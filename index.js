require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 8082;
const mongoose = require('mongoose');
const path = require("path");
const ejsMate = require("ejs-mate");
const methodOverride = require("method-override");
const wrapAsync = require("./utils/wrapAsync");
const ExpressError = require("./utils/ExpressError");
const { listingSchema } = require("./schema.js");
const flash = require('connect-flash');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

//Routers
const listings = require("./Routes/listings");
const userRoutes = require("./Routes/user");

// Configure Express
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// Configure EJS with ejs-mate
app.engine('ejs', ejsMate);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Database Connection
mongoose.connect("mongodb://127.0.0.1:27017/strayconnect")
.then(() => console.log("DB Connected"))
.catch(err => console.error("DB Connection Error:", err));

// Configure session and flash BEFORE routes
const sessionConfig = {
    secret: 'thisshouldbeabettersecret',
    resave: false,
    saveUninitialized: true,
    cookie: {
        httpOnly: true,
        expires: Date.now() + 1000 * 60 * 60 * 24 * 7, // 1 week
        maxAge: 1000 * 60 * 60 * 24 * 7
    },
    store: MongoStore.create({
        mongoUrl: 'mongodb://127.0.0.1:27017/strayconnect',
        touchAfter: 24 * 60 * 60 // 1 day
    })
};

app.use(session(sessionConfig));
app.use(flash());

// Initialize Passport and restore authentication state from session
app.use(passport.initialize());
app.use(passport.session());

// Configure Passport
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Create locals middleware
app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    res.locals.currentUser = req.user || null;
    next();
});

app.use("/demouser",async(req,res)=>{
    let fakeUser = new User({
      email:"student@gmail.com",
      username:"delta-student"
    });
    let registeredUser=await User.register(fakeUser,"password");
    res.send(registeredUser);
});

// Add demo-listing route here
app.get("/demo-listing", async (req, res) => {
    try {
        const Listings = require("./models/listings");
        
        const demoListing = new Listings({
            title: "Demo Listing",
            description: "This is a test listing to verify database storage",
            animalType: "Dog",
            location: "Test Location, Pune",
            contactInfo: "1234567890",
            urgencyLevel: "HIGH",
            image: {
                url: "https://images.unsplash.com/photo-1543466835-00a7907e9de1",
                filename: "demo_image"
            }
        });

        await demoListing.save();
        console.log("Demo listing created:", demoListing);
        res.json({ 
            message: "Demo listing created successfully", 
            listing: demoListing 
        });
    } catch (err) {
        console.error("Error creating demo listings:", err);
        res.status(500).json({ error: err.message });
    }
});

// Routes go after session and flash setup
app.use("/listings", listings);
app.use("/", userRoutes);

// Move root route before other routes
app.get('/', (req, res) => {
    res.redirect('/home');
});

// Home route accessible to everyone
app.get('/home', (req, res) => {
    res.render('pages/home', { cssFile: 'home-page' });
});

app.get('/about', (req, res) => {
    res.render('pages/About', { cssFile: 'About' });
});

app.get('/policy', (req, res) => {
    res.render('pages/policy', { cssFile: 'policy' });
});

app.get('/userManual', (req, res) => {
    res.render('pages/manual', {
        cssFiles: ['manual']
    });
});

// 404 handler
app.use((req, res, next) => {
    res.status(404).render('error', { 
        err: { message: 'Page not found!' },
        statusCode: 404
    });
});

// Error handler
app.use((err, req, res, next) => {
    const { statusCode = 500 } = err;
    if (!err.message) err.message = "Something Went Wrong!";
    res.status(statusCode).render("error", { err });
});

app.listen(port, () => {
    console.log(`app is listening on port ${port}`);
});