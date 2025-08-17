const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  posterUrl: { type: String, default: '' },
  startAt: { type: Date, required: true }, // date + time
  location: { type: String, required: true },
  category: { type: String, enum: ['seminar', 'fest', 'workshop'], required: true },
  cancellationHours: { type: Number, default: 24 } // cancel allowed until X hours before start
}, { timestamps: true });

module.exports = mongoose.model('Event', eventSchema);
