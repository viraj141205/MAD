// Code analysis controller logic
const CodeSubmission = require('../models/CodeSubmission');
const AnalysisResult = require('../models/AnalysisResult');
const codeAnalyzer = require('../utils/codeAnalyzer');

// Submit code for analysis
exports.submitCode = async (req, res) => {
  try {
    const { title, description, language, code, tags } = req.body;

    const submission = new CodeSubmission({
      userId: req.userId,
      title,
      description,
      language,
      code,
      tags: tags || [],
      status: 'pending',
    });

    await submission.save();
    res.status(201).json({
      message: 'Code submitted successfully',
      submission,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get code submissions
exports.getSubmissions = async (req, res) => {
  try {
    const submissions = await CodeSubmission.find({ userId: req.userId }).sort(
      { createdAt: -1 }
    );
    res.status(200).json(submissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get specific submission
exports.getSubmissionById = async (req, res) => {
  try {
    const submission = await CodeSubmission.findById(req.params.id);
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }
    res.status(200).json(submission);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update submission
exports.updateSubmission = async (req, res) => {
  try {
    const { title, description, language, code, tags } = req.body;
    const submission = await CodeSubmission.findByIdAndUpdate(
      req.params.id,
      { title, description, language, code, tags },
      { new: true }
    );

    res.status(200).json({
      message: 'Submission updated successfully',
      submission,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete submission
exports.deleteSubmission = async (req, res) => {
  try {
    const submission = await CodeSubmission.findByIdAndDelete(req.params.id);
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }
    res.status(200).json({ message: 'Submission deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Analyze code
exports.analyzeCode = async (req, res) => {
  try {
    const submission = await CodeSubmission.findById(req.params.submissionId);
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    submission.status = 'analyzing';
    await submission.save();

    // Perform code analysis
    const analysisData = await codeAnalyzer.analyze(submission.code, submission.language);

    const result = new AnalysisResult({
      submissionId: submission._id,
      userId: req.userId,
      quality: analysisData.quality,
      performance: analysisData.performance,
      security: analysisData.security,
      feedback: analysisData.feedback,
    });

    await result.save();
    submission.status = 'completed';
    await submission.save();

    res.status(200).json({
      message: 'Code analyzed successfully',
      result,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get analysis results
exports.getAnalysisResults = async (req, res) => {
  try {
    const result = await AnalysisResult.findOne({
      submissionId: req.params.submissionId,
    });
    if (!result) {
      return res.status(404).json({ message: 'Analysis result not found' });
    }
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all analysis results for user
exports.getUserAnalysisResults = async (req, res) => {
  try {
    const results = await AnalysisResult.find({ userId: req.userId }).sort({
      createdAt: -1,
    });
    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
