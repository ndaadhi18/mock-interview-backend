const axios = require('axios');

const JUDGE0_API_URL = process.env.JUDGE0_API_URL || 'http://localhost:2358'; // Default Judge0 URL
const JUDGE0_API_KEY = process.env.JUDGE0_API_KEY; // Load from .env

/**
 * Executes code using an external code execution API (e.g., Judge0).
 * @param {string} languageId - The ID of the programming language (e.g., 63 for JavaScript, 71 for Python).
 * @param {string} sourceCode - The code to be executed.
 * @param {string} [stdin] - Standard input for the program.
 * @returns {Object} - The execution result (stdout, stderr, status, etc.).
 */
async function executeCode(languageId, sourceCode, stdin = '') {
    try {
        const submissionPayload = {
            language_id: languageId,
            source_code: sourceCode,
            stdin: stdin,
            // Add other parameters like cpu_time_limit, memory_limit, etc. if needed
        };

        const headers = {};
        if (JUDGE0_API_KEY) {
            // Assuming RapidAPI or similar where API key is in a header
            headers['X-RapidAPI-Key'] = JUDGE0_API_KEY;
            // You might also need 'X-RapidAPI-Host' depending on your Judge0 setup
            // headers['X-RapidAPI-Host'] = 'judge0-ce.p.rapidapi.com';
        }

        // Make the API call to Judge0
        const response = await axios.post(
            `${JUDGE0_API_URL}/submissions?base64_encoded=false&wait=true`,
            submissionPayload,
            { headers }
        );

        return response.data;

    } catch (error) {
        console.error('Error executing code with Judge0:', error.message);
        // Handle different types of errors (network, API errors, etc.)
        let errorMessage = 'An unknown error occurred during code execution.';
        if (error.response) {
            // The request was made and the server responded with a status code
            // that falls out of the range of 2xx
            errorMessage = `Judge0 API Error: ${error.response.status} - ${error.response.data.message || JSON.stringify(error.response.data)}`;
        } else if (error.request) {
            // The request was made but no response was received
            errorMessage = 'No response received from Judge0 API. Is the service running and URL correct?';
        } else {
            // Something happened in setting up the request that triggered an Error
            errorMessage = `Error setting up Judge0 request: ${error.message}`;
        }

        return {
            stdout: null,
            stderr: errorMessage,
            compile_output: null,
            message: errorMessage,
            status: { id: 13, description: 'Internal Error' }, // Example status for internal error
        };
    }
}

module.exports = {
    executeCode,
};