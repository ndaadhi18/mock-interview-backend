const { InterviewSession } = require('../models');
const { saveMetricInternal } = require('./performanceMetricController');

// Create a new interview session
exports.createInterviewSession = async (req, res) => {
  try {
    const { userId, title, description, scheduledAt } = req.body;
    const newSession = await InterviewSession.create({ userId, title, description, scheduledAt });
    res.status(201).json(newSession);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all interview sessions
exports.getAllInterviewSessions = async (req, res) => {
  try {
    const sessions = await InterviewSession.findAll();
    res.status(200).json(sessions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get an interview session by ID
exports.getInterviewSessionById = async (req, res) => {
  try {
    const session = await InterviewSession.findByPk(req.params.id);
    if (session) {
      res.status(200).json(session);
    } else {
      res.status(404).json({ error: 'Interview session not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update an interview session by ID
exports.updateInterviewSession = async (req, res) => {
  try {
    const { title, description, scheduledAt, status } = req.body;
    const session = await InterviewSession.findByPk(req.params.id);
    if (session) {
      await session.update({ title, description, scheduledAt, status });
      res.status(200).json(session);
    } else {
      res.status(404).json({ error: 'Interview session not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete an interview session by ID
exports.deleteInterviewSession = async (req, res) => {
  try {
    const session = await InterviewSession.findByPk(req.params.id);
    if (session) {
      await session.destroy();
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'Interview session not found' });
    }
  } catch (error)
    {
        res.status(500).json({ error: error.message });
    }
};

// Complete an interview session and save performance metrics
exports.completeInterviewSession = async (req, res) => {
    try {
        const { id: interviewSessionId } = req.params;
        const { userId, technicalFeedback, behavioralFeedback } = req.body;

        if (!userId || !technicalFeedback || !behavioralFeedback) {
            return res.status(400).json({ error: 'userId, technicalFeedback, and behavioralFeedback are required.' });
        }

        // Validate technicalFeedback structure
        if (typeof technicalFeedback !== 'object' || technicalFeedback === null ||
            typeof technicalFeedback.correctness === 'undefined' ||
            typeof technicalFeedback.timeComplexity !== 'string' ||
            typeof technicalFeedback.spaceComplexity !== 'string' ||
            !Array.isArray(technicalFeedback.suggestions) ||
            typeof technicalFeedback.overallFeedback !== 'string') {
            return res.status(400).json({ error: 'Invalid technicalFeedback structure.' });
        }

        // Validate behavioralFeedback structure
        if (typeof behavioralFeedback !== 'object' || behavioralFeedback === null ||
            typeof behavioralFeedback.clarity !== 'number' ||
            typeof behavioralFeedback.communication !== 'number' ||
            typeof behavioralFeedback.structure !== 'number' ||
            typeof behavioralFeedback.feedback !== 'string' ||
            !Array.isArray(behavioralFeedback.improvementTips)) {
            return res.status(400).json({ error: 'Invalid behavioralFeedback structure.' });
        }

        // Ensure the interview session exists
        const session = await InterviewSession.findByPk(interviewSessionId);
        if (!session) {
            return res.status(404).json({ error: 'Interview session not found.' });
        }

        // Calculate scores (assuming feedback objects contain numerical scores)
        // For technical, we'll use a correctness score if available, or a default.
        const technicalScore = technicalFeedback.correctness !== undefined ? (technicalFeedback.correctness ? 5 : 1) : 3; // Example: 5 for correct, 1 for incorrect, 3 for N/A
        const behavioralScore = (behavioralFeedback.clarity + behavioralFeedback.communication + behavioralFeedback.structure) / 3; // Average of 1-5 scores

        const readinessScore = (technicalScore + behavioralScore) / 2; // Simple average

        // Save scores
        await saveMetricInternal(interviewSessionId, userId, 'technical_score', technicalScore);
        await saveMetricInternal(interviewSessionId, userId, 'behavioral_score', behavioralScore);
        await saveMetricInternal(interviewSessionId, userId, 'readiness_score', readinessScore);

        // Save strength/weakness areas (assuming AI feedback provides these as arrays or strings)
        // For technical feedback, suggestions can be considered weaknesses/areas for improvement
        if (technicalFeedback.suggestions && technicalFeedback.suggestions.length > 0) {
            await saveMetricInternal(interviewSessionId, userId, 'technical_weaknesses', technicalFeedback.suggestions);
        }
        // For behavioral feedback, we can extract insights from the overall feedback or specific scores
        if (behavioralFeedback.feedback) {
            await saveMetricInternal(interviewSessionId, userId, 'behavioral_feedback_summary', behavioralFeedback.feedback);
        }

        res.status(200).json({ message: 'Interview session completed and metrics saved successfully.', readinessScore });

    } catch (error) {
        console.error('Error completing interview session:', error);
        res.status(500).json({ error: error.message });
    }
};
