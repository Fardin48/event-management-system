const router = require('express').Router();
const asyncHandler = require('../middleware/asyncHandler');
const { auth, requireAdmin } = require('../middleware/auth');
const Event = require('../models/Event');

// GET /api/events?category=seminar&q=ai&upcoming=true
router.get('/', asyncHandler(async (req, res) => {
  const { category, q, upcoming } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (q) filter.$or = [
    { title: new RegExp(q, 'i') },
    { description: new RegExp(q, 'i') }
  ];
  if (upcoming === 'true') filter.startAt = { $gte: new Date() };
  const events = await Event.find(filter).sort({ startAt: 1 });
  res.json(events);
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  res.json(event);
}));

// Admin (Sprint 3, but useful for seeding manually now)
router.post('/', auth, requireAdmin, asyncHandler(async (req, res) => {
  const event = await Event.create(req.body);
  res.status(201).json(event);
}));
router.put('/:id', auth, requireAdmin, asyncHandler(async (req, res) => {
  const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(event);
}));
router.delete('/:id', auth, requireAdmin, asyncHandler(async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
}));

module.exports = router;
