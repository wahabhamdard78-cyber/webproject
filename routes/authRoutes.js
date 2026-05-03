const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const passport = require('passport');

// register
router.get('/register', (req, res) => res.render('auth/register'));

router.post('/register', async(req, res) => {
    const hash = await bcrypt.hash(req.body.password, 10);
    await User.create({ username: req.body.username, password: hash });
    res.redirect('/login');
});

// login
router.get('/login', (req, res) => res.render('auth/login'));

router.post('/login',
    passport.authenticate('local', {
        successRedirect: '/products',
        failureRedirect: '/login'
    })
);

// logout
router.get('/logout', (req, res) => {
    req.logout(() => {
        res.redirect('/login');
    });
});

module.exports = router;