const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const methodOverride = require('method-override');
const path = require('path');

const app = express();
const PORT = 3000;

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/lab_exam')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Could not connect to MongoDB', err));

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(session({
  secret: 'secret-key', // In production, use a secure secret
  resave: false,
  saveUninitialized: false
}));

// Session Middleware to pass user data to views
app.use((req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  next();
});

// Import Routes
const authRoutes = require('./routes/auth');
const courseRoutes = require('./routes/courses');

// Use Routes
app.use('/', authRoutes);
app.use('/courses', courseRoutes); // Note: requirement asks for /course/new and /courses... I'll map them carefully.
app.use('/course', courseRoutes);

// Home route redirect to courses
app.get('/', (req, res) => {
  res.redirect('/courses');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
