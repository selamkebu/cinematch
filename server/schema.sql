CREATE DATABASE IF NOT EXISTS netflix_clone;
USE netflix_clone;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS liked_movies (
  user_id INT NOT NULL,
  tmdb_id INT NOT NULL,
  media_type ENUM('movie','tv') NOT NULL,
  title VARCHAR(255) NOT NULL,
  poster_path VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, tmdb_id, media_type),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);