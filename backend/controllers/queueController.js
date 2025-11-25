const Queue = require('../models/Queue');

// Helper to shape queue entries for frontend
const mapQueue = (q) => ({
  id: q._id,
  queueNumber: q.number,
  customerName: q.userId && q.userId.name ? q.userId.name : 'Unknown',
  status: q.status,
  createdAt: q.timestamp ? q.timestamp.toISOString() : new Date().toISOString(),
});

// Customer takes a queue number
const takeQueue = async (req, res) => {
  if (!global.DB_CONNECTED) return res.status(503).json({ message: 'DB not connected - queue features disabled in limited mode' });
  try {
    const userId = req.user.id;

    // Find last number
    const last = await Queue.findOne().sort({ number: -1 }).exec();
    const nextNumber = last ? last.number + 1 : 1;

    const q = new Queue({ userId, number: nextNumber });
    await q.save();

    // populate user for name
    await q.populate('userId', 'name email');

    res.status(201).json(mapQueue(q));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// List queues
const getQueues = async (req, res) => {
  if (!global.DB_CONNECTED) return res.status(503).json({ message: 'DB not connected - queue features disabled in limited mode' });
  try {
    const queues = await Queue.find().populate('userId', 'name email').sort({ number: 1 }).exec();
    const mapped = queues.map(mapQueue);
    res.json(mapped);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Admin updates status
const updateQueue = async (req, res) => {
  if (!global.DB_CONNECTED) return res.status(503).json({ message: 'DB not connected - queue features disabled in limited mode' });
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!['waiting', 'in-progress', 'done'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const q = await Queue.findByIdAndUpdate(id, { status }, { new: true }).populate('userId', 'name email').exec();
    if (!q) return res.status(404).json({ message: 'Queue entry not found' });

    res.json(mapQueue(q));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Admin deletes
const deleteQueue = async (req, res) => {
  if (!global.DB_CONNECTED) return res.status(503).json({ message: 'DB not connected - queue features disabled in limited mode' });
  try {
    const { id } = req.params;
    const q = await Queue.findByIdAndDelete(id).exec();
    if (!q) return res.status(404).json({ message: 'Queue entry not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { takeQueue, getQueues, updateQueue, deleteQueue };
