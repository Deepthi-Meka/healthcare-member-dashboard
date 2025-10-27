const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  appointmentId: {
    type: String,
    unique: true,
    default: () => `APT-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`
  },
  provider: {
    name: { type: String, required: true },
    specialty: String,
    npi: String, // National Provider Identifier
    facility: {
      name: String,
      address: {
        street: String,
        city: String,
        state: String,
        zipCode: String
      },
      phone: String
    }
  },
  appointment: {
    type: {
      type: String,
      enum: ['consultation', 'follow-up', 'procedure', 'test', 'vaccination', 'therapy', 'emergency'],
      required: true
    },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    duration: { type: Number, default: 30 }, // in minutes
    timezone: { type: String, default: 'America/New_York' }
  },
  details: {
    reasonForVisit: String,
    symptoms: [String],
    notes: String,
    preparation: [String],
    followUpRequired: { type: Boolean, default: false }
  },
  status: {
    type: String,
    enum: ['scheduled', 'confirmed', 'rescheduled', 'cancelled', 'completed', 'no-show'],
    default: 'scheduled'
  },
  reminders: {
    email: { type: Boolean, default: true },
    sms: { type: Boolean, default: false },
    push: { type: Boolean, default: true },
    reminderTimes: [{ type: Number, default: [24, 2] }] // hours before appointment
  },
  telehealth: {
    isVirtual: { type: Boolean, default: false },
    platform: String,
    meetingLink: String,
    meetingId: String
  },
  insurance: {
    covered: { type: Boolean, default: true },
    copay: Number,
    preAuthRequired: { type: Boolean, default: false },
    referralRequired: { type: Boolean, default: false }
  },
  outcome: {
    attended: Boolean,
    diagnosis: [String],
    treatment: [String],
    prescriptions: [{
      medication: String,
      dosage: String,
      frequency: String,
      duration: String
    }],
    followUpDate: Date,
    notes: String
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for appointment date-time
appointmentSchema.virtual('appointmentDateTime').get(function() {
  const date = new Date(this.appointment.date);
  const [hours, minutes] = this.appointment.time.split(':');
  date.setHours(parseInt(hours), parseInt(minutes));
  return date;
});

// Virtual for time until appointment
appointmentSchema.virtual('timeUntilAppointment').get(function() {
  const now = new Date();
  const appointmentTime = this.appointmentDateTime;
  const diffTime = appointmentTime - now;
  return Math.ceil(diffTime / (1000 * 60 * 60)); // hours
});

// Virtual for appointment status description
appointmentSchema.virtual('statusDescription').get(function() {
  const statusMap = {
    scheduled: 'Appointment Scheduled',
    confirmed: 'Confirmed by Provider',
    rescheduled: 'Rescheduled',
    cancelled: 'Cancelled',
    completed: 'Completed',
    'no-show': 'Patient Did Not Show'
  };
  return statusMap[this.status] || this.status;
});

// Pre-save middleware to validate appointment date
appointmentSchema.pre('save', function(next) {
  if (this.isNew && this.appointment.date < new Date()) {
    return next(new Error('Appointment date cannot be in the past'));
  }
  next();
});

// Index for performance
appointmentSchema.index({ userId: 1, 'appointment.date': 1 });
appointmentSchema.index({ appointmentId: 1 });
appointmentSchema.index({ status: 1, 'appointment.date': 1 });

module.exports = mongoose.model('Appointment', appointmentSchema);