// backend/models/Report.js
const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    trim: true
  },
  disasterType: {
    type: String,
    enum: ['fire', 'flood', 'road_accident', 'earthquake', 'cyclone', 'landslide', 'other'],
    required: [true, 'Please specify disaster type']
  },
  location: {
    type: String,
    required: [true, 'Please provide a location'],
    trim: true
  },
  latitude: {
    type: Number,
    min: -90,
    max: 90
  },
  longitude: {
    type: Number,
    min: -180,
    max: 180
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['pending', 'verified', 'assigned', 'resolved'],
    default: 'pending'
  },
  rescueTeam: {
    type: String,
    enum: [
      'fire_emergency_services',
      'national_disaster_response_force',
      'police_department',
      'earthquake_disaster_assistance_team',
      'indian_coast_guard',
      'state_disaster_response_team',
      'other'
    ],
    default: null
  },
  assignedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  assignedAt: {
    type: Date,
    default: null
  },
  image: {
    type: String,
    default: null
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  reporterName: {
    type: String,
    required: true
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  verifiedAt: {
    type: Date,
    default: null
  },
  resolvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  resolvedAt: {
    type: Date,
    default: null
  },
  // ✅ ADD THESE FIELDS FOR RESOLUTION MESSAGE
  resolution_message: {
    type: String,
    default: null,
    trim: true,
    maxlength: [1000, 'Resolution message cannot exceed 1000 characters']
  },
  rescue_team_feedback: {
    type: String,
    default: null,
    trim: true
  }
}, {
  timestamps: true
});

// Index for faster queries
reportSchema.index({ status: 1, createdAt: -1 });
reportSchema.index({ severity: 1 });
reportSchema.index({ reportedBy: 1 });
reportSchema.index({ disasterType: 1 });

module.exports = mongoose.model('Report', reportSchema);