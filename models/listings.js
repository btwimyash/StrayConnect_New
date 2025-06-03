const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ListingSchema = new Schema({
    title: String,
    description: String,
    animalType: String,
    location: String,
    image: {
        url: String,
        filename: String
    },
    contactInfo: {
        type: Number,
        required: true
    },
    urgencyLevel: {
        type: String,
        required: true,
        enum: ['High', 'Medium', 'Low']
    },
    author: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
});

module.exports = mongoose.model('Listing', ListingSchema);