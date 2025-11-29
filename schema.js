const Joi=require('joi');
const { CATEGORY_ENUM } = require('./models/listing');

const listingSchema=Joi.object({
    listing:Joi.object({
        title:Joi.string().required(),
        description:Joi.string().required(),
        category:Joi.string().valid(...CATEGORY_ENUM).required(),
        price:Joi.number().min(0).required(),
        country:Joi.string().required(),
        location:Joi.string().required(),
        image:Joi.string().allow('',null),
        images:Joi.array().items(Joi.string()).default([])
    }).required()
});
module.exports={listingSchema};
const reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().min(1).max(5).required(),
        comment: Joi.string().required()
    }).required()
});

module.exports = { listingSchema, reviewSchema };