-- Run this file once to create all tables in interview_tracker_db
-- (Spring JPA with ddl-auto=update will also handle this automatically,
--  but keep this file as a reference and for manual setup)

-- interview_tracker_db tables

CREATE TABLE IF NOT EXISTS users (
  id            BIGINT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  is_premium    BOOLEAN DEFAULT FALSE,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS interviews (
  id           BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id      BIGINT NOT NULL,
  company_name VARCHAR(100) NOT NULL,
  role         VARCHAR(100) NOT NULL,
  status       ENUM('APPLIED','SHORTLISTED','INTERVIEW_SCHEDULED','OFFERED','REJECTED') DEFAULT 'APPLIED',
  applied_date DATE,
  job_url      VARCHAR(500),
  notes        TEXT,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS interview_rounds (
  id           BIGINT AUTO_INCREMENT PRIMARY KEY,
  interview_id BIGINT NOT NULL,
  round_type   VARCHAR(100),
  scheduled_at DATETIME,
  outcome      ENUM('PENDING','PASSED','FAILED','NO_SHOW') DEFAULT 'PENDING',
  feedback     TEXT,
  FOREIGN KEY (interview_id) REFERENCES interviews(id)
);

CREATE TABLE IF NOT EXISTS dsa_problems (
  id           BIGINT AUTO_INCREMENT PRIMARY KEY,
  title        VARCHAR(200) NOT NULL,
  topic        VARCHAR(100) NOT NULL,
  difficulty   ENUM('EASY','MEDIUM','HARD') NOT NULL,
  leetcode_url VARCHAR(500)
);

CREATE TABLE IF NOT EXISTS user_problem_progress (
  id             BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id        BIGINT NOT NULL,
  problem_id     BIGINT NOT NULL,
  is_solved      BOOLEAN DEFAULT FALSE,
  revision_count INT DEFAULT 0,
  notes          TEXT,
  last_attempted TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (problem_id) REFERENCES dsa_problems(id),
  UNIQUE KEY unique_user_problem (user_id, problem_id)
);

CREATE TABLE IF NOT EXISTS prep_notes (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id    BIGINT NOT NULL,
  topic      VARCHAR(200) NOT NULL,
  content    TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS subscriptions (
  id                  BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id             BIGINT NOT NULL,
  razorpay_order_id   VARCHAR(100),
  razorpay_payment_id VARCHAR(100),
  plan_type           ENUM('MONTHLY','LIFETIME') NOT NULL,
  status              ENUM('CREATED','PAID','FAILED') DEFAULT 'CREATED',
  start_date          TIMESTAMP,
  end_date            TIMESTAMP,
  created_at          TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS notification_preferences (
  id                  BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id             BIGINT NOT NULL UNIQUE,
  email_reminders     BOOLEAN DEFAULT FALSE,
  study_reminders     BOOLEAN DEFAULT FALSE,
  daily_reminder_time TIME DEFAULT '20:00:00',
  timezone            VARCHAR(50) DEFAULT 'Asia/Kolkata',
  FOREIGN KEY (user_id) REFERENCES users(id)
);
