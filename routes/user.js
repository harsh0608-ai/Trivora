const express = require('express');
const router = express.Router({ mergeParams: true });
const User = require('../models/user.js');
const wrapAsync = require('../utils/wrapAsync');
const passport = require('passport');
const { saveReturnTo } = require('../middleware.js');
const usercontroller = require('../controllers/user.js');


router.get('/signup',usercontroller.signupForm);

router.post('/signup', wrapAsync(usercontroller.signup));

router.get('/login', usercontroller.loginForm);

router.post('/login',saveReturnTo, passport.authenticate('local', 
    { failureFlash: true, failureRedirect: '/login' }),usercontroller.login);

router.get('/logout',usercontroller.logout );

module.exports = router;