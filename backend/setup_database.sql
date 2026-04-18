CREATE DATABASE IF NOT EXISTS `beautify petals_db`;
USE `beautify petals_db`;

-- Task 7: Users table
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255),
  bio TEXT
);

-- Task 2/7: Posts table (shared schema)
CREATE TABLE IF NOT EXISTS posts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id VARCHAR(100),
  title VARCHAR(255),
  body TEXT,
  likes INT DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- SEED DATA
INSERT INTO users (name, bio) VALUES
('Rukhsar', 'Mobile App Developer | React Native Enthusiast');

INSERT INTO posts (user_id, title, body, likes) VALUES
('Alex_Dev', 'Just launched my new app!', 'It''s been a long journey but finally, the aura social feed is alive. Database connection is smooth and UI feels great.', 120),
('Sarah_Designer', 'Thoughts on React Native?', 'React Native is simply amazing for cross-platform apps. The hot reloading saves so much time compared to native iOS/Android development.', 84);
