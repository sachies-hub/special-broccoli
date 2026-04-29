const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  category: {
    type: String,
    enum: ['cardio', 'strength', 'flexibility', 'balance'],
    required: true
  },
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced']
  },
  targetMuscles: [String],
  instructions: [String],
  videoUrl: String,
  imageUrl: String,
  duration: Number,
  caloriesBurned: Number,
  equipment: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Exercise', exerciseSchema);
