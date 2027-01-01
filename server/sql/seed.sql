-- Données de démonstration (à exécuter après schema.sql)
USE bibliotheque;
SET NAMES utf8mb4;

INSERT IGNORE INTO books (isbn, titre, auteur, categorie, total_exemplaires) VALUES
('9780132350884', 'Clean Code', 'Robert C. Martin', 'Génie logiciel', 3),
('9780262033848', 'Introduction to Algorithms', 'Cormen, Leiserson, Rivest, Stein', 'Algorithmique', 2),
('9780201633610', 'Design Patterns', 'Gamma, Helm, Johnson, Vlissides', 'Génie logiciel', 1),
('9780131103627', 'The C Programming Language', 'Kernighan, Ritchie', 'Programmation', 4);
