const express = require('express');
const router = express.Router({ mergeParams: true });
const Listings = require("../models/listings");
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressError");
const { listingSchema } = require("../schema.js");
const { storage } = require('../utils/cloudinary');
const multer = require('multer');
const upload = multer({ storage });


const validateListing = (req, res, next) => {
    console.log('Raw request body:', req.body);
    console.log('File upload details:', req.file);

    if (!req.body.listing) {
        req.body.listing = {};
    }

    if (req.file) {
        req.body.listing.image = {
            url: req.file.path,
            filename: req.file.filename
        };
        console.log('Image data after processing:', req.body.listing.image);
    }

    let { error } = listingSchema.validate(req.body);
    if (error) {
        console.log('Validation error:', error.details);
        let errMsg = error.details.map(el => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

//index route
// Updated index route with debugging
router.get("/", wrapAsync(async (req, res) => {
    try {
        console.log('Fetching all listings...');
        const allListings = await Listings.find({}).populate('author');

        if (!allListings || allListings.length === 0) {
            console.log('No listings found in database');
            req.flash('info', 'No listings found. Be the first to report an animal in need!');
        }

        res.render("listings/index", {
            allListings,
            searchQuery: req.query.q || '',
            success: req.flash('success'),
            error: req.flash('error')
        });
    } catch (err) {
        console.error('Error fetching listings:', err);
        req.flash('error', 'Error loading listings');
        res.redirect('/');
    }
}));


//search route
router.get("/search", wrapAsync(async (req, res) => {
    try {
        const searchQuery = req.query.q;
        console.log('Search query:', searchQuery);

        if (!searchQuery) {
            return res.redirect('/listings');
        }

        // Search in animalType, location, and description
        const searchResults = await Listings.find({
            $or: [
                { animalType: { $regex: searchQuery, $options: 'i' } },
                { location: { $regex: searchQuery, $options: 'i' } },
                { description: { $regex: searchQuery, $options: 'i' } }
            ]
        });

        console.log('Search results:', searchResults);

        res.render("listings/index", {
            allListings: searchResults,
            searchQuery: searchQuery,
            success: req.flash('success'),
            error: req.flash('error')
        });
    } catch (err) {
        console.error('Error searching listings:', err);
        req.flash('error', 'Error performing search');
        res.redirect('/listings');
    }
}));

router.get("/new", (req, res) => {
    if (!req.isAuthenticated()) {
        req.flash("error", "You must be logged in to create a listing");
        return res.redirect("/login");
    }
    res.render("listings/new.ejs");
});

//show route
// router.get("/:id", wrapAsync(async (req, res) => {
//     const listing = await Listings.findById(id).populate('author');
//     if (!listing) {
//         req.flash('error', 'Listing not found');
//         return res.redirect('/listings');
//     }
//     res.render("listings/show.ejs", {
//         listing,
//         searchQuery: req.query.q || ''
//     });
// }));

router.get("/:id", wrapAsync(async (req, res) => {
    let { id } = req.params;
    const listing = await Listings.findById(id).populate('author');
    console.log(listing);
    if (!listing) {
        req.flash('error', 'Listing not found');
        return res.redirect('/listings');
    }
    res.render("listings/show", {
        listing,
        searchQuery: req.query.q || ''
    });
}));

// Add this POST route after your other routes
router.post("/", upload.single('image'), wrapAsync(async (req, res) => {
    try {
        // Check if user is authenticated
        if (!req.isAuthenticated()) {
            req.flash("error", "You must be logged in to create a listing");
            return res.redirect("/login");
        }

        console.log('Raw request body:', req.body);
        console.log('File upload details:', req.file);

        const listingData = {
            description: req.body.listing.description,
            animalType: req.body.listing.animalType,
            location: req.body.listing.location,
            contactInfo: req.body.listing.contactInfo,
            urgencyLevel: req.body.listing.urgencyLevel,
            author: req.user._id
        };

        listingData.title = req.body.listing.title || req.body.listing.animalType;

        if (req.file) {
            listingData.image = {
                url: req.file.path,
                filename: req.file.filename
            };
            console.log('Image data being saved:', listingData.image);
        }

        console.log('Final listing data to save:', listingData);

        const newListing = new Listings(listingData);
        await newListing.save();
        console.log('Saved listing:', newListing);

        req.flash('success', 'Successfully created a new listing!');
        return res.redirect('/listings');
    } catch (err) {
        console.error('Error creating listing:', err);
        req.flash('error', `Error creating listing: ${err.message}`);
        return res.redirect('/listings/new');
    }
}));

module.exports = router;