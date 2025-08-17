require('dotenv').config();
const connectDB = require('../config/db');
const Event = require('../models/Event');

(async () => {
  await connectDB();
  await Event.deleteMany({});
  await Event.insertMany([
    {
      title: 'AI Seminar',
      description: 'Intro to AI',
      posterUrl: '',
      startAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      location: 'Auditorium A',
      category: 'seminar',
      cancellationHours: 24
    },
    {
      title: 'Tech Fest 2025',
      description: 'Showcase & fun',
      posterUrl: '',
      startAt: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
      location: 'Main Ground',
      category: 'fest',
      cancellationHours: 48
    },
    {
      title: 'React Workshop',
      description: 'Hands-on session',
      posterUrl: '',
      startAt: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
      location: 'Lab 3',
      category: 'workshop',
      cancellationHours: 12
    },
  ]);
  console.log('Seeded events');
  process.exit(0);
})();
