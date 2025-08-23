const { GoogleGenerativeAI } = require('@google/generative-ai');

// Use hardcoded key for testing, or switch to environment variable.
// const GEMINI_API_KEY = 'YOUR_HARDCODED_KEY';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Aggressive debugging for API key loading
console.log('DEBUG: GEMINI_API_KEY:', GEMINI_API_KEY ? 'Loaded (length: ' + GEMINI_API_KEY.length + ')' : 'NOT LOADED');

let genAI = null;
let model = null;

try {
    // Initialize the Google Generative AI model
    genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    model = genAI.getGenerativeModel({ model: "gemini-pro" });
    console.log('DEBUG: Gemini AI model initialized successfully.');
} catch (initError) {
    console.error('CRITICAL ERROR: Failed to initialize Gemini AI model!');
    console.error('Initialization Error Details:', initError.message);
    console.error('Initialization Error Object:', JSON.stringify(initError, null, 2));
    // Allow subsequent calls to fail and log their errors
}

// Exported for route-level direct test (works with app.get, etc.)
async function testGeminiConnection(req, res) {
    console.log('Attempting Gemini connection test...');
    try {
        if (!model) throw new Error("Gemini model not initialized.");
        const result = await model.generateContent("Say hello world");
        const response = await result.response;
        return res.json({ success: true, message: response.text() });
    } catch (error) {
        console.error('❌ Gemini API Test FAILED:', error.message);
        res.status(500).json({
            success: false,
            message: error.message,
            details: error.stack || error
        });
    }
}

// General Gemini question generation logic
async function generateQuestions(type, difficulty, count = 1) {
    if (!GEMINI_API_KEY || !model) {
        console.warn("GEMINI_API_KEY/model is not set. Using simulated question generation.");
        return Array.from({ length: count }).map((_, i) => ({
            type,
            content: `Simulated ${type} question ${i + 1} (Difficulty: ${difficulty || 'N/A'})`,
            difficulty,
            testCases: type === 'technical' ? { input: 'simulated_input', output: 'simulated_output' } : null,
        }));
    }

    let prompt = `Generate ${count} ${difficulty ? difficulty + ' ' : ''}${type} interview questions.`;
    if (type === 'technical') {
        prompt += ` For technical questions, include a clear problem statement, input format, output format, and at least two example test cases with explanations.`;
        prompt += ` Format each question as a JSON object with keys: "problemStatement", "inputFormat", "outputFormat", "exampleTestCases".`;
    } else if (type === 'behavioral') {
        prompt += ` For behavioral questions, make them scenario-based and encourage a STAR method response.`;
        prompt += ` Format each question as a JSON object with keys: "question".`;
    }
    prompt += ` Return ONLY a JSON array of these question objects. Do NOT include any other text, explanations, or conversational elements.`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        let text = response.text() || '[]';

        // Debug log
        console.log('Raw Gemini response:', text);

        let parsedQuestions;
        try {
            parsedQuestions = JSON.parse(text);
        } catch (directParseError) {
            // Try extracting JSON block
            console.warn('Direct parse failed. Attempting to extract JSON from response:', text);
            const jsonMatch = text.match(/``````/);
            if (jsonMatch && jsonMatch[1]) {
                parsedQuestions = JSON.parse(jsonMatch[1]);
            } else {
                throw new Error('No valid JSON block in response.');
            }
        }

        // Ensure valid response
        if (Array.isArray(parsedQuestions)) {
            return parsedQuestions.slice(0, count).map(q => ({
                type,
                content: type === 'technical' ? q.problemStatement : q.question,
                difficulty,
                testCases: type === 'technical' ? q.exampleTestCases : null,
            }));
        } else {
            throw new Error('Gemini API did not return an array.');
        }
    } catch (error) {
        console.error('Error generating questions with Gemini:', error.message);
        return Array.from({ length: count }).map((_, i) => ({
            type,
            content: `Simulated ${type} question ${i + 1} (API Error Fallback)`,
            difficulty,
            testCases: type === 'technical' ? { input: 'simulated_input', output: 'simulated_output' } : null,
        }));
    }
}

// Behavioral prompt generation
async function generateBehavioralPrompt(context = '') {
    if (!GEMINI_API_KEY || !model) {
        console.warn("GEMINI_API_KEY/model not set. Returning simulated prompt.");
        return context ? `Simulated follow-up prompt based on: ${context}` : `Simulated initial behavioral prompt.`;
    }
    let prompt =
        context ?
            `Generate a follow-up behavioral interview question based on the candidate's previous answer: "${context}"` :
            `Generate a challenging behavioral interview question.`;
    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text().trim();
    } catch (error) {
        console.error('Error generating behavioral prompt with Gemini:', error.message);
        return context ? `Simulated follow-up prompt (API Error Fallback) based on: ${context}` : `Simulated initial behavioral prompt (API Error Fallback).`;
    }
}

// Behavioral answer evaluation
async function evaluateBehavioralAnswer(question, answer) {
    if (!GEMINI_API_KEY || !model) {
        console.warn("GEMINI_API_KEY/model not set. Returning simulated evaluation.");
        return {
            clarity: 3,
            communication: 3,
            structure: 3,
            feedback: 'Simulated feedback (API Key Missing): Focus on providing specific examples.'
        };
    }
    const prompt = `Evaluate the following behavioral interview answer for clarity, communication, and structure, using the STAR method as a guideline.
Scoring: 1 (Poor) - 5 (Excellent).
Clarity: How easy is it to understand the candidate's points?
Communication: How well does the candidate articulate their thoughts and engage the listener?
Structure: How well is the answer organized, following a logical flow (e.g., STAR)?

Question: "${question}"
Answer: "${answer}"

Return your response as a JSON object with the following keys:
- clarity: number (1-5)
- communication: number (1-5)
- structure: number (1-5)
- feedback: string (overall constructive feedback, referencing specific parts of the answer)
- improvementTips: array of strings (actionable advice for the candidate to improve their answer)
`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        try {
            return JSON.parse(text);
        } catch (parseError) {
            console.warn('Could not parse Gemini behavioral evaluation as JSON. Returning raw text.', text);
            return { clarity: 0, communication: 0, structure: 0, feedback: `Raw AI response: ${text}` };
        }
    } catch (error) {
        console.error('Error evaluating behavioral answer with Gemini:', error.message);
        return { clarity: 0, communication: 0, structure: 0, feedback: 'Simulated feedback (API Error Fallback): An error occurred during evaluation.' };
    }
}

async function getTechnicalCodeFeedback(code, language, question = '', executionResult = {}) {
    if (!GEMINI_API_KEY || !model) {
        console.warn("GEMINI_API_KEY/model not set. Returning simulated technical code feedback.");
        return {
            correctness: false,
            timeComplexity: 'N/A',
            spaceComplexity: 'N/A',
            suggestions: ['Simulated feedback (API Key Missing): Consider edge cases.'],
            overallFeedback: 'Simulated feedback (API Key Missing): Good attempt!',
        };
    }
    let prompt = `Provide constructive feedback on the following ${language} code. Analyze its correctness, time complexity, space complexity, and adherence to best practices. Suggest improvements.\n\n`;
    if (question) {
        prompt += `The code is intended to solve this problem: "${question}"\n\n`;
    }
    prompt += `Code:\n\`\`\`${language}\n${code}\n\`\`\`\n`;

    if (executionResult && executionResult.status) {
        prompt += `Code Execution Status: ${executionResult.status.description}\n`;
        if (executionResult.stdout) prompt += `Standard Output:\n\`\`\`\n${executionResult.stdout}\n\`\`\`\n`;
        if (executionResult.stderr) prompt += `Standard Error:\n\`\`\`\n${executionResult.stderr}\n\`\`\`\n`;
        if (executionResult.compile_output) prompt += `Compile Output:\n\`\`\`\n${executionResult.compile_output}\n\`\`\`\n`;
    }
    prompt += `
Format your response as a JSON object with the following keys:
- correctness: boolean (true if the code appears to solve the problem correctly, false otherwise)
- timeComplexity: string (e.g., "O(N)", "O(N log N)")
- spaceComplexity: string (e.g., "O(1)", "O(N)")
- suggestions: array of strings (actionable advice for improving correctness, efficiency, readability, or best practices)
- overallFeedback: string (a concise summary of the code's strengths and weaknesses)
`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        try {
            return JSON.parse(text);
        } catch (parseError) {
            console.warn('Could not parse Gemini technical feedback as JSON. Returning raw text.', text);
            return {
                correctness: false,
                timeComplexity: 'N/A',
                spaceComplexity: 'N/A',
                suggestions: [`Raw AI response: ${text}`],
                overallFeedback: 'Failed to parse AI feedback.',
            };
        }
    } catch (error) {
        console.error('Error getting technical code feedback with Gemini:', error.message);
        return {
            correctness: false,
            timeComplexity: 'N/A',
            spaceComplexity: 'N/A',
            suggestions: ['Simulated feedback (API Error Fallback): An error occurred during feedback generation.'],
            overallFeedback: 'Simulated feedback (API Error Fallback): An error occurred during feedback generation.',
        };
    }
}

module.exports = {
    generateQuestions,
    generateBehavioralPrompt,
    evaluateBehavioralAnswer,
    getTechnicalCodeFeedback,
    testGeminiConnection // this function can now be used directly in Express routes
};
