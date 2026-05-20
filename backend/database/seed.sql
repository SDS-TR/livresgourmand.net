SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE gift_list_items;
TRUNCATE TABLE gift_lists;
TRUNCATE TABLE payments;
TRUNCATE TABLE order_items;
TRUNCATE TABLE orders;
TRUNCATE TABLE commentaires;
TRUNCATE TABLE avis;
TRUNCATE TABLE products;
TRUNCATE TABLE categories;
TRUNCATE TABLE users;
TRUNCATE TABLE contact_messages;
SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO categories (name, description) VALUES
('Pâtisserie', 'Desserts, gâteaux et techniques sucrées'),
('Cuisine québécoise', 'Saveurs et traditions du Québec'),
('Cuisine du monde', 'Recettes internationales'),
('Cuisine végétarienne', 'Plats sans viande'),
('Techniques de chef', 'Méthodes professionnelles');

-- Mot de passe : demo1234
INSERT INTO users (email, password, nom, role) VALUES
('client@livresgourmands.net', '$2b$10$rQZ8K8Y5Y5Y5Y5Y5Y5Y5YuGKxPLACEHOLDER', 'Marie Client', 'client'),
('editeur@livresgourmands.net', '$2b$10$rQZ8K8Y5Y5Y5Y5Y5Y5Y5YuGKxPLACEHOLDER', 'Jean Éditeur', 'editeur'),
('gestionnaire@livresgourmands.net', '$2b$10$rQZ8K8Y5Y5Y5Y5Y5Y5Y5YuGKxPLACEHOLDER', 'Sophie Gestionnaire', 'gestionnaire'),
('admin@livresgourmands.net', '$2b$10$rQZ8K8Y5Y5Y5Y5Y5Y5Y5YuGKxPLACEHOLDER', 'Admin Principal', 'administrateur');

INSERT INTO products (name, auteur, isbn, niveau, price, image, category_id, description, stock, popularite) VALUES
('Pâtisserie pour tous', 'Anne Tremblay', '978-2-1234-0001-1', 'debutant', 34.95,
 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80', 1,
 'Les bases de la pâtisserie maison expliquées simplement.', 25, 120),
('Le Larousse des desserts', 'Collectif Larousse', '978-2-1234-0002-8', 'chef', 59.95,
 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&q=80', 1,
 'Référence complète pour les professionnels et passionnés.', 15, 95),
('Méditerranée en 30 minutes', 'Luca Bianchi', '978-2-1234-0006-6', 'amateur', 29.95,
 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&q=80', 3,
 'Recettes méditerranéennes rapides pour les soirs de semaine.', 30, 88),
('Végétarien gourmand', 'Claire Martin', '978-2-1234-0007-3', 'amateur', 32.95,
 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80', 4,
 'Cuisine végétarienne savoureuse sans compromis.', 20, 76),
('Sans viande, avec style', 'Claire Martin', '978-2-1234-0008-0', 'debutant', 28.95,
 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80', 4,
 'Initiation à une alimentation végétarienne élégante.', 18, 65),
('Techniques du chef à la maison', 'Pierre Dubois', '978-2-1234-0009-7', 'chef', 44.95,
 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=500&q=80', 5,
 'Gestes et méthodes des cuisines professionnelles adaptés au domicile.', 12, 110),
('Boulangerie maison', 'Isabelle Roy', '978-2-1234-0011-0', 'debutant', 36.95,
 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80', 1,
 'Pains, brioches et viennoiseries réussis à la maison.', 22, 82);
