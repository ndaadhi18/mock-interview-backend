const { getTechnicalCodeFeedback } = require('../utils/ai');

exports.getCodeFeedback = async (req, res) => {
    try {
        const { code, language, question } = req.body;

        if (!code || !language) {
            return res.status(400).json({ error: 'Code and language are required.' });
        }

        const feedback = await getTechnicalCodeFeedback(code, language, question);
        res.status(200).json({ feedback });
    } catch (error) {
        console.error('Error getting code feedback:', error);
        res.status(500).json({ error: error.message });
    }
};
