-- loans (Karem) : nécessite la table books, créée avant
CREATE TABLE IF NOT EXISTS loans (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  user_id       INT          NOT NULL,
  book_id       INT          NOT NULL,
  date_emprunt  DATE         NOT NULL,
  date_prevue   DATE         NOT NULL,
  date_retour   DATE         NULL,
  penalite      DECIMAL(8,2) NOT NULL DEFAULT 0,
  penalite_payee BOOLEAN     NOT NULL DEFAULT FALSE,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (book_id) REFERENCES books(id)
) ENGINE=InnoDB;