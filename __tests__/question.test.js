const request = require('supertest');
const app = require('../src/app'); // Assuming your Express app is exported from src/app.js

// Mock OpenAI to prevent actual API calls during testing
jest.mock('openai', () => {
    return jest.fn().mockImplementation(() => {
        return {
            chat: {
                completions: {
                    create: jest.fn().mockImplementation((params) => {
                        // Simulate different responses based on prompt or model
                        if (params.messages[0].content.includes('technical')) {
                            return Promise.resolve({
                                choices: [{
                                    message: {
                                        content: JSON.stringify([
                                            {
                                                "problemStatement": "Write a function to reverse a string.",
                                                "inputFormat": "string",
                                                "outputFormat": "string",
                                                "exampleTestCases": [
                                                    {"input": "hello", "output": "olleh"},
                                                    {"input": "world", "output": "dlrow"}
                                                ]
                                            }
                                        ])
                                    }
                                }]
                            });
                        } else if (params.messages[0].content.includes('behavioral')) {
                            return Promise.resolve({
                                choices: [{
                                    message: {
                                        content: JSON.stringify([
                                            {"question": "Describe a time you had to deal with a difficult coworker."}
                                        ])
                                    }
                                }]
                            });
                        }
                        return Promise.resolve({ choices: [{ message: { content: '{}' } }] });
                    })
                }
            }
        };
    });
});

describe('Question Generation API', () => {
    // Before all tests, ensure the server is ready
    beforeAll(async () => {
        // If your app needs database connection or other async setup,
        // you might need to add it here. For simple API tests, often not needed.
    });

    // After all tests, clean up
    afterAll(async () => {
        // Close database connections if any
    });

    it('should generate a technical question', async () => {
        const res = await request(app)
            .post('/questions/generate')
            .send({
                type: 'technical',
                difficulty: 'easy',
                count: 1
            });

        expect(res.statusCode).toEqual(200);
        expect(res.body).toBeInstanceOf(Array);
        expect(res.body.length).toBeGreaterThan(0);
        expect(res.body[0]).toHaveProperty('content');
        expect(res.body[0]).toHaveProperty('testCases');
        expect(res.body[0].type).toEqual('technical');
    });

    it('should generate a behavioral question', async () => {
        const res = await request(app)
            .post('/questions/generate')
            .send({
                type: 'behavioral',
                count: 1
            });

        expect(res.statusCode).toEqual(200);
        expect(res.body).toBeInstanceOf(Array);
        expect(res.body.length).toBeGreaterThan(0);
        expect(res.body[0]).toHaveProperty('content');
        expect(res.body[0].type).toEqual('behavioral');
    });

    // Add more tests for error cases, different counts, etc.
});
