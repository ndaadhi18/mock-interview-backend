-- Seed Data for Interview Platform
-- Run this after table_creation.sql

-- 1. Sample Users
INSERT INTO users (username, email, password_hash, role) VALUES
('dr_strange', 'dr.strange@avengers.edu', '$2b$10$examplehashedpasswordstring1234', 'professor'), -- password: 'password123'
('peter_parker', 'peter.parker@avengers.edu', '$2b$10$examplehashedpasswordstring5678', 'student'); -- password: 'password123'

INSERT INTO profiles (user_id, full_name, track, skill_level) VALUES
(2, 'Peter Parker', 'fullstack', 'intermediate');

-- 2. Coding Questions (questions table)
INSERT INTO questions (title, problem_statement, difficulty, category, example_input1, example_output1, example_input2, example_output2, constraints) VALUES
-- EASY
(
    'Two Sum',
    'Given an array of integers nums and an integer target, return the indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.',
    'easy',
    'algorithm',
    'nums = [2,7,11,15], target = 9',
    '[0,1]',
    'nums = [3,2,4], target = 6',
    '[1,2]',
    '2 <= nums.length <= 10^4. -10^9 <= nums[i] <= 10^9. -10^9 <= target <= 10^9.'
),
(
    'Reverse a String',
    'Write a function that reverses a string. The input string is given as an array of characters. You must do this by modifying the input array in-place with O(1) extra memory.',
    'easy',
    'algorithm',
    's = ["h","e","l","l","o"]',
    '["o","l","l","e","h"]',
    's = ["H","a","n","n","a","h"]',
    '["h","a","n","n","a","H"]',
    '1 <= s.length <= 10^5. s[i] is a printable ascii character.'
),
-- MEDIUM
(
    'Add Two Numbers',
    'You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list in reverse order.',
    'medium',
    'data_structure',
    'l1 = [2,4,3], l2 = [5,6,4]',
    '[7,0,8]',
    'l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]',
    '[8,9,9,9,0,0,0,1]',
    'The number of nodes in each linked list is in the range [1, 100]. 0 <= Node.val <= 9. It is guaranteed that the list represents a number that does not have leading zeros.'
),
(
    'Longest Substring Without Repeating Characters',
    'Given a string s, find the length of the longest substring without repeating characters.',
    'medium',
    'algorithm',
    's = "abcabcbb"',
    '3',
    's = "pwwkew"',
    '3',
    '0 <= s.length <= 5 * 10^4. s consists of English letters, digits, symbols and spaces.'
),
-- HARD
(
    'Median of Two Sorted Arrays',
    'Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log (m+n)).',
    'hard',
    'algorithm',
    'nums1 = [1,3], nums2 = [2]',
    '2.00000',
    'nums1 = [1,2], nums2 = [3,4]',
    '2.50000',
    'nums1.length == m. nums2.length == n. 0 <= m <= 1000. 0 <= n <= 1000. 1 <= m + n <= 2000. -10^6 <= nums1[i], nums2[i] <= 10^6.'
);

-- 3. Test Cases for Coding Questions (test_cases table)
-- Assuming the question_id for 'Two Sum' is 1, 'Reverse String' is 2, etc.
INSERT INTO test_cases (question_id, input, expected_output, is_hidden) VALUES
-- Test Cases for Two Sum (ID: 1)
(1, '[2,7,11,15], 9', '[0,1]', FALSE),
(1, '[3,2,4], 6', '[1,2]', FALSE),
(1, '[3,3], 6', '[0,1]', TRUE), -- Hidden test case
-- Test Cases for Reverse String (ID: 2)
(2, '["h","e","l","l","o"]', '["o","l","l","e","h"]', FALSE),
(2, '["H","a","n","n","a","h"]', '["h","a","n","n","a","H"]', FALSE),
(2, '["a","b","c","d","e"]', '["e","d","c","b","a"]', TRUE), -- Hidden test case
-- Test Cases for Add Two Numbers (ID: 3)
-- Note: Input representation for linked lists might need a custom format for your runner.
(3, '[2,4,3], [5,6,4]', '[7,0,8]', FALSE),
(3, '[0], [0]', '[0]', FALSE),
(3, '[9,9,9,9,9,9,9], [9,9,9,9]', '[8,9,9,9,0,0,0,1]', TRUE), -- Hidden test case
-- Test Cases for Longest Substring (ID: 4)
(4, '"abcabcbb"', '3', FALSE),
(4, '"pwwkew"', '3', FALSE),
(4, '" "', '1', TRUE), -- Hidden test case: a space
-- Test Cases for Median of Arrays (ID: 5)
(5, '[1,3], [2]', '2.0', FALSE),
(5, '[1,2], [3,4]', '2.5', FALSE),
(5, '[0,0], [0,0]', '0.0', TRUE); -- Hidden test case

-- 4. Behavioral Questions (behavioral_questions table)
INSERT INTO behavioral_questions (question_text, difficulty, category) VALUES
-- EASY
('Tell me about yourself.', 'easy', 'Introduction'),
('What are your strengths and weaknesses?', 'easy', 'Self-Assessment'),
('Why do you want to work at this company?', 'easy', 'Motivation'),
-- MEDIUM
('Describe a time you faced a difficult technical challenge. How did you overcome it?', 'medium', 'Problem-Solving'),
('Tell me about a time you had a conflict with a teammate. How was it resolved?', 'medium', 'Teamwork'),
('Describe a project you are most proud of and what you would do differently now.', 'medium', 'Experience'),
-- HARD
('Imagine you disagree with your technical lead on a fundamental architectural decision. How do you handle it?', 'hard', 'Conflict Resolution'),
('How would you explain a complex technical concept (like APIs) to a non-technical stakeholder?', 'hard', 'Communication'),
('Describe a time you failed. What did you learn from it?', 'hard', 'Resilience');

-- 5. (Optional) A Sample Question Pool
INSERT INTO question_pools (professor_id, pool_name, description, difficulty_level, category) VALUES
(1, 'Algorithms Fundamentals', 'A set of core algorithm problems for beginner interviews.', 'easy', 'algorithms');

-- Add questions to the pool (assuming pool_id is 1)
INSERT INTO pool_questions (pool_id, question_id) VALUES
(1, 1), -- Two Sum
(1, 2); -- Reverse String