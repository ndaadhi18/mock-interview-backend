console.log('SERVER STARTING: This message should appear in the console.'); // <--- ADD THIS LINE
require('dotenv').config();
const express = require("express");
const app = express();
const PORT = 5000;

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

const userRoutes = require('./routes/userRoutes');
app.use('/users', userRoutes);

const interviewSessionRoutes = require('./routes/interviewSessionRoutes');
app.use('/interview-sessions', interviewSessionRoutes);

const questionRoutes = require('./routes/questionRoutes');
app.use('/questions', questionRoutes);

const codeExecutionRoutes = require('./routes/codeExecutionRoutes');
app.use('/code-execution', codeExecutionRoutes);

const behavioralInterviewRoutes = require('./routes/behavioralInterviewRoutes');
app.use('/behavioral-interview', behavioralInterviewRoutes);

const performanceMetricRoutes = require('./routes/performanceMetricRoutes');
app.use('/metrics', performanceMetricRoutes);

const feedbackRoutes = require('./routes/feedbackRoutes');
app.use('/feedback', feedbackRoutes);

// NEW: Temporary route to test Gemini connection
const { testGeminiConnection } = require('./utils/ai'); // Import the new function
app.get('/test-gemini-connection', async (req, res) => {
  try {
    const result = await testGeminiConnection();
    res.json(result);
  } catch (error) {
    console.error('Error in /test-gemini-connection route:', error);
    res.status(500).json({ success: false, message: 'Internal server error during Gemini test.' });
  }
});

// Only listen if the file is run directly (not imported for testing)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app; // Export the app for testing
