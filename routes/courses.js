const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// Authentication Middleware
const requireLogin = (req, res, next) => {
  if (!req.session.user) {
    return res.redirect('/login');
  }
  next();
};

// Apply middleware to all course routes
router.use(requireLogin);

// READ ALL: GET /courses
router.get('/', async (req, res) => {
  try {
    // If the base path is /course, this would be /course/ which is fine, 
    // but in app.js we have app.use('/courses', courseRoutes) and app.use('/course', courseRoutes).
    // Let's handle the specific paths carefully in app.js. 
    // Assuming this router is mounted on both /courses and /course.
    // If path is exactly /courses
    if (req.baseUrl === '/course' && req.path === '/') {
        return res.redirect('/courses');
    }
    const courses = await Course.find();
    res.render('courses/index', { courses });
  } catch (error) {
    console.error(error);
    res.send('Error fetching courses');
  }
});

// CREATE FORM: GET /course/new
// Note: because this router might be mounted on /courses or /course, we can just match /new
router.get('/new', (req, res) => {
  res.render('courses/new');
});

// CREATE: POST /courses
router.post('/', async (req, res) => {
  try {
    const { courseName, price, image, duration, courseStartDate } = req.body;
    const newCourse = new Course({
      courseName,
      price,
      image,
      duration,
      courseStartDate
    });
    await newCourse.save();
    res.redirect('/courses');
  } catch (error) {
    console.error(error);
    res.send('Error creating course');
  }
});

// SHOW: GET /courses/:id
router.get('/:id', async (req, res) => {
  try {
    if (req.params.id === 'new') return; // Prevent clash with /new
    const course = await Course.findById(req.params.id);
    if (!course) return res.send('Course not found');
    res.render('courses/show', { course });
  } catch (error) {
    console.error(error);
    res.send('Error fetching course');
  }
});

// EDIT FORM: GET /courses/:id/edit
router.get('/:id/edit', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.send('Course not found');
    res.render('courses/edit', { course });
  } catch (error) {
    console.error(error);
    res.send('Error fetching course for edit');
  }
});

// EDIT: PUT /courses/:id or POST /courses/:id/edit
// Based on requirement: /courses/:id/edit (but proper REST would use PUT on /courses/:id)
// We will use PUT and method-override
router.put('/:id', async (req, res) => {
  try {
    const { price, image, duration, courseStartDate } = req.body;
    
    // Only update fields other than courseName
    // Find the course first to verify it exists
    const course = await Course.findById(req.params.id);
    if (!course) return res.send('Course not found');

    course.price = price;
    course.image = image;
    course.duration = duration;
    course.courseStartDate = courseStartDate;

    await course.save();
    res.redirect(`/courses/${req.params.id}`);
  } catch (error) {
    console.error(error);
    res.send('Error updating course');
  }
});

// DELETE functionality: POST /courses/:id/delete or DELETE /courses/:id
// Using proper routing convention usually means DELETE /courses/:id
router.delete('/:id', async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.redirect('/courses');
  } catch (error) {
    console.error(error);
    res.send('Error deleting course');
  }
});

module.exports = router;
