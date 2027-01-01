CREATE DATABASE IF NOT EXISTS bibliotheque CHARACTER SET utf8mb4;
USE bibliotheque;

-- users (Ilyas)
CREATE TABLE IF NOT EXISTS users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  nom           VARCHAR(100) NOT NULL,
  email         VARCHAR(190) NOT NULL UNIQUE,
  password_hash CHAR(60)     NOT NULL,
  role          ENUM('user','admin') NOT NULL DEFAULT 'user',
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- books (Mouad), loans (Karem), reservations (Ismail) : ajoutez vos tables ci-dessous

-- books (Mouad)
CREATE TABLE IF NOT EXISTS books (
  id                INT AUTO_INCREMENT PRIMARY KEY,
  isbn              VARCHAR(20)  NOT NULL UNIQUE,
  titre             VARCHAR(200) NOT NULL,
  auteur            VARCHAR(150) NOT NULL,
  categorie         VARCHAR(80),
  total_exemplaires INT NOT NULL DEFAULT 1,
  CHECK (total_exemplaires >= 0)
) ENGINE=InnoDB;

-- loans (Karem)
CREATE TABLE IF NOT EXISTS loans (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  user_id        INT          NOT NULL,
  book_id        INT          NOT NULL,
  date_emprunt   DATE         NOT NULL,
  date_prevue    DATE         NOT NULL,
  date_retour    DATE         NULL,
  penalite       DECIMAL(8,2) NOT NULL DEFAULT 0,
  penalite_payee BOOLEAN      NOT NULL DEFAULT FALSE,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (book_id) REFERENCES books(id)
) ENGINE=InnoDB;
