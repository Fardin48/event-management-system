const router = require('express').Router();
const asyncHandler = require('../middleware/asyncHandler');
const { auth } = require('../middleware/auth');
const Registration = require('../models/Registration');
const Event = require('../models/Event');
const nodemailer = require('nodemailer');

const maybeMailer = () => {
  if (!process.env.SMTP_HOST) return null;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });
};

// POST /api/registrations { eventId }
router.post('/', auth, asyncHandler(async (req, res) => {
  const { eventId } = req.body;
  const event = await Event.findById(eventId);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  if (event.startAt < new Date()) return res.status(400).json({ message: 'Event already started' });

  const reg = await Registration.create({ user: req.user.id, event: eventId });

  // optional email
  const mailer = maybeMailer();
  if (mailer) {
    try {
      await mailer.sendMail({
        from: '"Events" <no-reply@example.com>',
        to: 'test@example.com', // you may use the user's email if you fetch it
        subject: `Registration confirmed: ${event.title}`,
        text: `You are registered for ${event.title} on ${new Date(event.startAt).toLocaleString()}`,
      });
    } catch (e) {
      // ignore email failures in MVP
    }
  }

  res.status(201).json({ message: 'Registration successful', registration: reg });
}));

// GET /api/registrations/me
router.get('/me', auth, asyncHandler(async (req, res) => {
  const regs = await Registration.find({ user: req.user.id })
    .populate('event')
    .sort({ createdAt: -1 });
  res.json(regs);
}));

// DELETE /api/registrations/:id  (cancel if allowed time)
router.delete('/:id', auth, asyncHandler(async (req, res) => {
  const reg = await Registration.findOne({ _id: req.params.id, user: req.user.id }).populate('event');
  if (!reg) return res.status(404).json({ message: 'Registration not found' });
  if (reg.status === 'cancelled') return res.status(400).json({ message: 'Already cancelled' });

  const now = new Date();
  const cutoff = new Date(reg.event.startAt.getTime() - reg.event.cancellationHours * 60 * 60 * 1000);
  if (now > cutoff) {
    return res.status(400).json({ message: `Cancellation window closed (${reg.event.cancellationHours}h before start)` });
  }

  reg.status = 'cancelled';
  await reg.save();
  res.json({ message: 'Registration cancelled', registration: reg });
}));

module.exports = router;
