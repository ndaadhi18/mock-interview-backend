-- interview_platform_complete_schema.sql
-- Fresh implementation with all fixes and question pool system

-- Drop existing tables if they exist (for clean setup)
DROP TABLE IF EXISTS results CASCADE;
DROP TABLE IF EXISTS interview_questions CASCADE;
DROP TABLE IF EXISTS pool_questions CASCADE;
DROP TABLE IF EXISTS question_pools CASCADE;
DROP TABLE IF EXISTS interviews CASCADE;
DROP TABLE IF EXISTS submissions CASCADE;
DROP TABLE IF EXISTS pair_progress CASCADE;
DROP TABLE IF EXISTS pair_sessions CASCADE;
DROP TABLE IF EXISTS test_cases CASCADE;
DROP TABLE IF EXISTS solutions CASCADE;
DROP TABLE IF EXISTS questions CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- USERS table (authentication & roles)
CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('student', 'professor')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- PROFILES table (extra user info with track and skill level)
CREATE TABLE profiles (
    profile_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    roll_number VARCHAR(50),
    course VARCHAR(100),
    year_of_study INT,
    department VARCHAR(100),
    designation VARCHAR(100),
    track VARCHAR(50) CHECK (track IN ('frontend', 'backend', 'fullstack', 'data_science', 'mobile')),
    skill_level VARCHAR(20) DEFAULT 'beginner' CHECK (skill_level IN ('beginner', 'intermediate', 'advanced')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- CODING QUESTIONS (main question bank)
CREATE TABLE questions (
    question_id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    problem_statement TEXT NOT NULL,
    difficulty VARCHAR(20) CHECK (difficulty IN ('easy', 'medium', 'hard')),
    category VARCHAR(50) CHECK (category IN ('algorithm', 'data_structure', 'frontend', 'backend', 'database', 'system_design')),
    example_input1 TEXT,
    example_output1 TEXT,
    example_input2 TEXT,
    example_output2 TEXT,
    constraints TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- QUESTION POOLS (for professor's organized question sets)
CREATE TABLE question_pools (
    pool_id SERIAL PRIMARY KEY,
    professor_id INT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    pool_name VARCHAR(100) NOT NULL,
    description TEXT,
    difficulty_level VARCHAR(20) CHECK (difficulty_level IN ('easy', 'medium', 'hard')),
    category VARCHAR(50) CHECK (category IN ('frontend', 'backend', 'fullstack', 'data_science', 'algorithms')),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(professor_id, pool_name)
);

-- POOL QUESTIONS (junction table linking pools to questions)
CREATE TABLE pool_questions (
    pool_id INT NOT NULL REFERENCES question_pools(pool_id) ON DELETE CASCADE,
    question_id INT NOT NULL REFERENCES questions(question_id) ON DELETE CASCADE,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (pool_id, question_id)
);

-- INTERVIEWS table (without question_id - supports multiple questions)
CREATE TABLE interviews (
    interview_id SERIAL PRIMARY KEY,
    student_id INT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    professor_id INT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    scheduled_at TIMESTAMP NOT NULL,
    started_at TIMESTAMP,
    ended_at TIMESTAMP,
    overall_score INT,
    overall_feedback TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'scheduled' 
        CHECK (status IN ('scheduled', 'in_progress', 'completed', 'cancelled')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    -- Your requested constraints:
    CONSTRAINT uq_student_professor UNIQUE (student_id, professor_id, started_at),
    CONSTRAINT chk_valid_times CHECK (started_at IS NULL OR ended_at IS NULL OR started_at < ended_at)
);

-- INTERVIEW QUESTIONS (multiple questions per interview with performance tracking)
CREATE TABLE interview_questions (
    interview_question_id SERIAL PRIMARY KEY,
    interview_id INT NOT NULL REFERENCES interviews(interview_id) ON DELETE CASCADE,
    question_id INT NOT NULL REFERENCES questions(question_id) ON DELETE RESTRICT,
    pool_id INT REFERENCES question_pools(pool_id) ON DELETE SET NULL,
    question_order INT NOT NULL DEFAULT 1,
    is_completed BOOLEAN DEFAULT FALSE,
    score INT CHECK (score >= 0 AND score <= 100),
    feedback TEXT,
    time_spent INTERVAL,
    selection_reason VARCHAR(50) CHECK (selection_reason IN ('initial', 'performance_based', 'adaptive', 'time_constraint', 'topic_weakness')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(interview_id, question_id)
);

-- TEST CASES for coding questions
CREATE TABLE test_cases (
    test_case_id SERIAL PRIMARY KEY,
    question_id INT NOT NULL REFERENCES questions(question_id) ON DELETE CASCADE,
    input TEXT NOT NULL,
    expected_output TEXT NOT NULL,
    is_hidden BOOLEAN DEFAULT FALSE
);

-- SOLUTIONS (reference implementations)
CREATE TABLE solutions (
    solution_id SERIAL PRIMARY KEY,
    question_id INT NOT NULL REFERENCES questions(question_id) ON DELETE CASCADE,
    language VARCHAR(50) NOT NULL,
    code TEXT NOT NULL
);

-- SUBMISSIONS by students
CREATE TABLE submissions (
    submission_id SERIAL PRIMARY KEY,
    student_id INT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    question_id INT NOT NULL REFERENCES questions(question_id) ON DELETE CASCADE,
    interview_question_id INT REFERENCES interview_questions(interview_question_id) ON DELETE SET NULL,
    code TEXT NOT NULL,
    language VARCHAR(50) NOT NULL,
    passed_test_cases INT DEFAULT 0,
    total_test_cases INT DEFAULT 0,
    status VARCHAR(20) DEFAULT 'pending' 
        CHECK (status IN ('pending', 'running', 'accepted', 'failed')),
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- RESULTS table (without redundant student/professor IDs)
CREATE TABLE results (
    result_id SERIAL PRIMARY KEY,
    interview_id INT NOT NULL REFERENCES interviews(interview_id) ON DELETE CASCADE,
    coding_score INT CHECK (coding_score >= 0 AND coding_score <= 100),
    interview_score INT CHECK (interview_score >= 0 AND interview_score <= 100),
    overall_score INT CHECK (overall_score >= 0 AND overall_score <= 100),
    llm_feedback TEXT,
    professor_feedback TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- PAIR PROGRAMMING SESSIONS
CREATE TABLE pair_sessions (
    session_id SERIAL PRIMARY KEY,
    question_id INT NOT NULL REFERENCES questions(question_id) ON DELETE CASCADE,
    student1_id INT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    student2_id INT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'active'
        CHECK (status IN ('active', 'ended')),
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ended_at TIMESTAMP
);

-- PAIR PROGRAMMING PROGRESS (shared code state)
CREATE TABLE pair_progress (
    progress_id SERIAL PRIMARY KEY,
    session_id INT NOT NULL REFERENCES pair_sessions(session_id) ON DELETE CASCADE,
    code TEXT NOT NULL,
    language VARCHAR(50),
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- INTERVIEW QUESTIONS (non-coding) - Optional table if needed
CREATE TABLE behavioral_questions (
    behavioral_question_id SERIAL PRIMARY KEY,
    question_text TEXT NOT NULL,
    difficulty VARCHAR(20) CHECK (difficulty IN ('easy', 'medium', 'hard')),
    category VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==================== INDEXES FOR PERFORMANCE ====================
-- Your requested indexes:
CREATE INDEX idx_interviews_student ON interviews(student_id);
CREATE INDEX idx_interviews_professor ON interviews(professor_id);
CREATE INDEX idx_submissions_student_question ON submissions(student_id, question_id);
CREATE INDEX idx_results_interview ON results(interview_id);
CREATE INDEX idx_interviews_student_professor ON interviews(student_id, professor_id);

-- Additional recommended indexes:
CREATE INDEX idx_interview_questions_interview ON interview_questions(interview_id);
CREATE INDEX idx_interview_questions_question ON interview_questions(question_id);
CREATE INDEX idx_interview_questions_pool ON interview_questions(pool_id);
CREATE INDEX idx_pool_questions_pool ON pool_questions(pool_id);
CREATE INDEX idx_pool_questions_question ON pool_questions(question_id);
CREATE INDEX idx_questions_difficulty ON questions(difficulty);
CREATE INDEX idx_questions_category ON questions(category);
CREATE INDEX idx_profiles_track ON profiles(track);
CREATE INDEX idx_profiles_skill_level ON profiles(skill_level);
CREATE INDEX idx_submissions_interview_question ON submissions(interview_question_id);
CREATE INDEX idx_submissions_status ON submissions(status);

-- ==================== SAMPLE DATA (Optional) ====================
-- Uncomment if you want sample data for testing
/*
INSERT INTO users (username, email, password_hash, role) VALUES 
('prof_smith', 'smith@university.edu', 'hash123', 'professor'),
('student_john', 'john@student.edu', 'hash456', 'student');

INSERT INTO profiles (user_id, full_name, track, skill_level) VALUES
(2, 'John Doe', 'frontend', 'intermediate');
*/