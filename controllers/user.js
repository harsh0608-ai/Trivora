const User = require('../models/user.js');
const passport = require('passport');

module.exports.signupForm =  (req, res) => {
    res.render('users/signup.ejs');
}

module.exports.signup = async (req, res, next) => {
    try {
        const { username,email, password } = req.body;
        const user = new User({ username, email });
        const registeredUser = await User.register(user, password);
        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }
            req.flash('success', 'Welcome to Trivora!');
            return res.redirect('/listings');
        });
    } catch (e) {
        req.flash('error', e.message);
        return res.redirect('/signup');
    }
}

module.exports.loginForm = (req, res) => {
    res.render('users/login.ejs');
}
module.exports.login = (req, res) => {
    req.flash('success', 'Welcome back!');
    res.redirect(res.locals.redirecturl || '/listings');
}
module.exports.logout = (req, res, next) => {
    req.logout(function(err) {
        if (err) { return next(err); }
        req.flash('success', 'you have logged out successfully!');
        res.redirect('/listings');
    });
}