const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// Register Form
router.get('/register', (req, res) => {
  res.render('auth/register');
});

// Register Action
router.post('/register', async (req, res) => {
  try {
    const { name, password, gender, number } = req.body;
    
    // Check if user already exists (optional but good practice)
    const existingUser = await User.findOne({ name });
    if (existingUser) {
      return res.send('User already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name,
      password: hashedPassword,
      gender,
      number
    });

    await newUser.save();
    res.redirect('/login');
  } catch (error) {
    console.error(error);
    res.send('Error registering user: ' + error.message);
  }
});

// Login Form
router.get('/login', (req, res) => {
  res.render('auth/login');
});

// Login Action
router.post('/login', async (req, res) => {
  try {
    const { name, password } = req.body;
    const user = await User.findOne({ name });

    if (!user) {
      return res.send('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.send('Invalid credentials');
    }

    // Set session
    req.session.user = {
      _id: user._id,
      name: user.name
    };

    res.redirect('/courses');
  } catch (error) {
    console.error(error);
    res.send('Error logging in');
  }
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) console.error(err);
    res.redirect('/login');
  });
});

module.exports = router;
