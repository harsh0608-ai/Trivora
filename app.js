require("dotenv").config();
console.log(process.env.SECRET);

const express = require('express');
const app = express();
const port = 8080;
const methodOverride = require('method-override');
app.use(methodOverride('_method'));

const session = require('express-session');
const MongoStore = require('connect-mongo');
const flash = require('connect-flash');

const path = require('path');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
const ejsMate = require('ejs-mate');    
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, 'public')));
const ExpressError=require("./utils/ExpressError.js");
const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require('./models/user.js');

const mongoose = require('mongoose');

const listings=require('./routes/listings.js');
const reviews=require('./routes/review.js');
const users=require('./routes/user.js');


const Listing = require('./models/listing.js');


const dbUrl=process.env.ATLASDB_URL ;

// Initialize and start the application
async function startApp() {
    try {
        // Step 1: Connect to MongoDB
        await mongoose.connect(dbUrl);
        console.log("MongoDB connected");
        
        // Step 2: Create MongoStore AFTER connection using the connected mongoose instance
        const store = MongoStore.create({
            client: mongoose.connection.getClient(),
            touchAfter: 24*3600,
        });

        store.on("error", function(e){
            console.log("SESSION STORE ERROR", e);
        });

        const sessionOptions = {
            store:store,
            secret: process.env.SESSION_SECRET,
            resave: false,
            saveUninitialized: true,
            cookies:{
                expires: Date.now() + 1000 * 60 * 60 * 24 * 7,
                maxAge: 1000 * 60 * 60 * 24 * 7,
                httpOnly:true,
            }    
        };

        // Step 3: Setup middleware with session
        app.use(session(sessionOptions));
        app.use(flash());

        app.use(passport.initialize());
        app.use(passport.session());
        passport.use(new LocalStrategy(User.authenticate()));
        passport.serializeUser(User.serializeUser());
        passport.deserializeUser(User.deserializeUser());

        app.use((req, res, next) => {
            res.locals.success = req.flash('success');
            res.locals.error = req.flash('error');
            res.locals.currentUser = req.user;
            next();
        });

        app.use('/listings', listings);
        app.use('/listings/:id/reviews', reviews);
        app.use('/', users);

        // Catch-all route for non-existent routes (must be after all other routes)
        app.use((req, res, next) => {
            next(new ExpressError("Page Not Found", 404));
        });

        // Error handling middleware (must be last)
        app.use((err,req,res,next)=>{
            // Don't try to send response if headers already sent
            if (res.headersSent) {
                return;
            }
            let {statusCode=500,message="Something went wrong!"} = err;
            if (err.name === 'ValidationError') {
                statusCode = 400;
                message = err.message;
            }
            res.status(statusCode).render("error.ejs",{message});
        });

        // Step 4: Start server
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });

    } catch (err) {
        console.error("Failed to start application:", err);
        process.exit(1);
    }
}

// Start the application
startApp();