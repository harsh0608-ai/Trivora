const mongoose = require('mongoose');
const review = require('./review');
const Schema = mongoose.Schema;
const Review = require('./review');

// Category Enum
const CATEGORY_ENUM = [
    'Trending',
    'Worldwide',
    'Iconic City',
    'Adventure',
    'Amazing Pool',
    'Nature',
    'Surfing',
    'Camping',
    'Arctic',
    'Beach',
    'Mountain',
    'Desert',
    'Luxury',
    'Budget',
    'Historical',
    'Modern',
    'Eco-Friendly',
    'Urban',
    'Island'
];

const listingSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
    },
    category: {
        type: String,
        enum: CATEGORY_ENUM,
        required: true
    },
    image:{
        url: {
            type: String,
            default:"https://images.unsplash.com/photo-1749448621505-ed86401fec28?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            set: (v) => v && v.trim() !== "" ? v : "https://images.unsplash.com/photo-1749448621505-ed86401fec28?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        },
        filename: String,
    },
    price: {
        type: Number,

        required: true
    },
    location: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true
    },
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: 'Review'
        }
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    }

});
listingSchema.post('findOneAndDelete', async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });
    }
});

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;
module.exports.CATEGORY_ENUM = CATEGORY_ENUM;