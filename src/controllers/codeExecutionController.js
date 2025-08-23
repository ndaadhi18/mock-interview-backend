const { executeCode } = require('../utils/codeExecutor');
const { getTechnicalCodeFeedback } = require('../utils/ai');

exports.runCode = async (req, res) => {
    try {
        const { languageId, sourceCode, stdin, question } = req.body;

        if (!languageId || !sourceCode) {
            return res.status(400).json({ error: 'languageId and sourceCode are required.' });
        }

        let executionResult;
        try {
            executionResult = await executeCode(languageId, sourceCode, stdin);
        } catch (execError) {
            console.error('Error executing code with Judge0:', execError);
            return res.status(500).json({ error: 'Failed to execute code: ' + execError.message });
        }
        
        let aiFeedback = {};
        if (question) { // Only get AI feedback if a question is provided
            try {
                aiFeedback = await getTechnicalCodeFeedback(sourceCode, languageId, question, executionResult);
            } catch (aiError) {
                console.error('Error getting AI technical feedback:', aiError);
                // Continue without AI feedback if it fails, or return an error if critical
                // For now, we'll just log and proceed with empty feedback
                aiFeedback = { error: 'Failed to get AI feedback.' };
            }
        }

        res.status(200).json({ ...executionResult, aiFeedback });
    } catch (error) {
        console.error('Error in runCode controller:', error);
        res.status(500).json({ error: error.message });
    }
};
