const Review = require('../models/review.js');
const Listing = require('../models/listing.js');

module.exports.createreview =  async (req, res) => {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
        req.flash('error', 'Listing not found');
        return res.redirect('/listings');
    }
    const newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();
    req.flash('success', 'Successfully added a new review!');
    res.redirect(`/listings/${listing._id}`);
}

module.exports.deleteReview =  async (req, res) => {
    const { id, reviewId } = req.params;
    const listing = await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    if (!listing) {
        req.flash('error', 'Listing not found');
        return res.redirect('/listings');
    }
    const review = await Review.findByIdAndDelete(reviewId);
    if (!review) {
        req.flash('error', 'Review not found');
        return res.redirect(`/listings/${id}`);
    }
    req.flash('success', 'Successfully deleted the review!');
    res.redirect(`/listings/${id}`);
}