const { Question } = require('../models');
const { generateQuestions } = require('../utils/ai');

exports.generateAndSaveQuestions = async (req, res) => {
    try {
        const { type, difficulty, count } = req.body;

        if (!type) {
            return res.status(400).json({ error: 'Question type is required.' });
        }

        const generatedQuestions = await generateQuestions(type, difficulty, count);

        const savedQuestions = [];
        for (const q of generatedQuestions) {
            const newQuestion = await Question.create(q);
            savedQuestions.push(newQuestion);
        }

        res.status(201).json({ message: 'Questions generated and saved successfully', questions: savedQuestions });
    } catch (error) {
        console.error('Error generating and saving questions:', error);
        res.status(500).json({ error: error.message });
    }
};
