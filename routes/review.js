const express = require('express');
const router = express.Router({ mergeParams: true });
const { validateReview,isLoggedIn, isReviewOwner} = require('../middleware.js');
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require('../models/review.js');
const Listing = require('../models/listing.js');
const reviewController = require('../controllers/reviews.js');

//review route
router.post('/',isLoggedIn, validateReview,wrapAsync(reviewController.createreview));

// delete review route
router.delete('/:reviewId',isLoggedIn,isReviewOwner, wrapAsync(reviewController.deleteReview));

module.exports = router;    