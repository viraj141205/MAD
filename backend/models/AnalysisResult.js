// Analysis result schema and model
const mongoose = require('mongoose');

const analysisResultSchema = new mongoose.Schema(
  {
    submissionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CodeSubmission',
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    quality: {
      score: {
        type: Number,
        min: 0,
        max: 100,
      },
      issues: [
        {
          type: String,
          severity: {
            type: String,
            enum: ['low', 'medium', 'high'],
          },
          description: String,
          lineNumber: Number,
        },
      ],
    },
    performance: {
      timeComplexity: String,
      spaceComplexity: String,
      suggestions: [String],
    },
    security: {
      vulnerabilities: [
        {
          type: String,
          severity: String,
          description: String,
        },
      ],
    },
    feedback: String,
    analyzedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('AnalysisResult', analysisResultSchema);
