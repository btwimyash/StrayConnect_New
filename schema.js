const Joi = require("joi");

const listingSchema = Joi.object({
    listing: Joi.object({
        // Notice we don't require "title" since it's not in your form
        description: Joi.string().required(),
        animalType: Joi.string().required(),
        location: Joi.string().required(),
        contactInfo: Joi.string().pattern(/^\d{10}$/).required(), // Changed to string to match pattern
        urgencyLevel: Joi.string().required().valid('High', 'Medium', 'Low'),
        image: Joi.object({
            url: Joi.string().optional(),
            filename: Joi.string().optional()
        }).optional()
    }).required()
});

module.exports = { listingSchema };