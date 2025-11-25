const express = require('express');
const router = express.Router();
const { auth, requireRole } = require('../middleware/auth');
const { takeQueue, getQueues, updateQueue, deleteQueue } = require('../controllers/queueController');

// Customer takes a number
router.post('/take', auth, requireRole('customer'), takeQueue);

// List queues (both)
router.get('/', auth, getQueues);

// Admin updates (support PUT and PATCH)
router.put('/:id', auth, requireRole('admin'), updateQueue);
router.patch('/:id', auth, requireRole('admin'), updateQueue);
router.delete('/:id', auth, requireRole('admin'), deleteQueue);

module.exports = router;
