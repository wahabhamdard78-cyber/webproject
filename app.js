const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const passport = require('passport');
const methodOverride = require('method-override');
const tailwindcss = require('@tailwindcss/vite')
const app = express();

// DB
mongoose.connect('mongodb://localhost:27017/tue-db');

// View engine
app.set('view engine', 'ejs');
app.set('views', './views');

// Middleware (ORDER IS CRITICAL)
app.use(express.urlencoded({ extended: true }));
app.use(express.json())
app.use(express.static('public'));
app.use(methodOverride('_method'));
const expressLayouts = require('express-ejs-layouts');


// SESSION (must come BEFORE passport)
app.use(session({
    secret: 'secret',
    resave: false,
    saveUninitialized: false
}));

// PASSPORT
app.use(passport.initialize());
app.use(passport.session());
require('./config/passport')(passport);

// ROUTES
app.use('/', require('./routes/authRoutes'));
app.use('/products', require('./routes/productRoutes'));

// Home redirect
app.get('/', (req, res) => {
    res.redirect('/products');
});

// //login route
app.get('/login', (req, res) => {
    res.render('auth/login');
});

// START SERVER
app.listen(3000, () => {
    console.log('Server running on port 3000');
});