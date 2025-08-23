const { generateBehavioralPrompt, evaluateBehavioralAnswer } = require('../utils/ai');

exports.getBehavioralPrompt = async (req, res) => {
    try {
        const { context } = req.body; // Optional context for follow-up questions
        const prompt = await generateBehavioralPrompt(context);
        res.status(200).json({ prompt });
    } catch (error) {
        console.error('Error generating behavioral prompt:', error);
        res.status(500).json({ error: error.message });
    }
};

exports.evaluateAnswer = async (req, res) => {
    try {
        const { question, answer } = req.body;

        if (!question || !answer) {
            return res.status(400).json({ error: 'Question and answer are required for evaluation.' });
        }

        const evaluation = await evaluateBehavioralAnswer(question, answer);
        res.status(200).json({ evaluation });
    } catch (error) {
        console.error('Error evaluating behavioral answer:', error);
        res.status(500).json({ error: error.message });
    }
};
