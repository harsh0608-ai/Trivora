const Listing = require('../models/listing.js');
const { CATEGORY_ENUM } = require('../models/listing.js');


module.exports.index = async (req, res) => {
    const { category } = req.query;
    let filter = {};
    
    if (category && CATEGORY_ENUM.includes(category)) {
        filter = { category: category };
    }
    
    const listings = await Listing.find(filter);
    res.render('listings/index.ejs', { listings: listings, selectedCategory: category || null, categories: CATEGORY_ENUM });
}

module.exports.newForm = async (req, res) => {
    res.render("listings/new.ejs");
}

module.exports.showListing = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate('owner');
    if (!listing) {
        req.flash('error', 'Listing not found');
        return res.redirect('/listings');
    }
    res.render('listings/show.ejs', { listing: listing });
}

module.exports.createListing = async (req, res,next) => {
    const listingData = req.body.listing;
    
    // Use Cloudinary URL from multer-storage-cloudinary
    if (req.file) {
        listingData.image = {
            url: req.file.path,
            filename: req.file.filename
        };
    }
    
    const newlistings=new Listing(listingData);
    newlistings.owner=req.user._id;
    await newlistings.save();
    req.flash('success', 'Successfully created a new listing!');
    res.redirect(`/listings`);
}

module.exports.editForm = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        throw new ExpressError("Listing not found", 400);
    }
    let originalImage = listing.image?.url || '';
    if (originalImage) {
        originalImage = originalImage.replace('/upload/', '/upload/w_200/');
    }
    res.render("listings/edit.ejs", { listing, originalImage });
}

module.exports.updateListing = async (req, res) => {
    const { id } = req.params;
    const updateData = req.body.listing;

    // Handle image update before database update
    if (req.file) {
        updateData.image = {
            url: req.file.path,
            filename: req.file.filename
        };
    }

    const listing = await Listing.findByIdAndUpdate(id, updateData, { runValidators: true, new: true });
    
    if (!listing) {
        req.flash('error', 'Listing not found');
        return res.redirect('/listings');
    }
    
    req.flash('success', 'Successfully updated the listing!');
    res.redirect(`/listings/${listing._id}`);
}

module.exports.deleteListing = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findByIdAndDelete(id);
    if (!listing) {
        throw new ExpressError("Listing not found", 404);
    }
    req.flash('success', 'Successfully deleted the listing!');
    res.redirect("/listings");
}