const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  fileName: {
    type: String,
    required: [true, 'File name is required'],
    unique: true,
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['frontend', 'backend', 'tools', 'other'],
  },
  displayName: {
    type: String,
    required: [true, 'Display name is required'],
  },
  fileExtension: {
    type: String,
    required: [true, 'File extension is required'],
  },
  content: [
    {
      line: Number,
      content: String,
      delay: Number,
    }
  ],
  icon: {
    type: String,
    default: 'FileCode',
  },
  color: {
    type: String,
    default: 'text-blue-400',
  },
  order: {
    type: Number,
    default: 0,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedAt field before saving
skillSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Skill', skillSchema);
