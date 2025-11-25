const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { uploadImage, uploadImages } = require('../controllers/uploadController');
const { auth } = require('../middleware/auth');

// Authenticated single-image upload (backwards compatible)
router.post('/image', auth, upload.single('image'), uploadImage);

// Authenticated multiple-images upload (used by frontend) - field name: 'images'
router.post('/', auth, upload.array('images', 20), uploadImages);

module.exports = router;
