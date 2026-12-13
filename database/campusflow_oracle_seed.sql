-- ====================================================================
-- CampusFlow: AI-Powered Multi-College Digital Canteen Token System
-- Oracle AI Database 26ai Free Seed Data
-- Compatible with Oracle SQL Developer
-- Credentials for all seeded users: password123
-- BCrypt: $2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi
-- ====================================================================

-- 1. SEED COLLEGES (3 Colleges)
INSERT INTO colleges (code, name, email_domain, address) 
VALUES ('KCE', 'Karpagam College of Engineering', 'kce.ac.in', 'Myleripalayam Village, Othakkalmandapam, Coimbatore, Tamil Nadu 641032');

INSERT INTO colleges (code, name, email_domain, address) 
VALUES ('KIT', 'Karpagam Institute of Technology', 'kit.ac.in', 'S.F.No.247, 248, L&T Bypass Road, Seerapalayam, Coimbatore, Tamil Nadu 641105');

INSERT INTO colleges (code, name, email_domain, address) 
VALUES ('KAHE', 'Karpagam Academy of Higher Education', 'kahe.edu.in', 'Pollachi Main Road, Eachanari Post, Coimbatore, Tamil Nadu 641021');

-- 2. SEED SYSTEM ADMIN
INSERT INTO users (full_name, email, password_hash, role, college_id)
VALUES ('CampusFlow Admin', 'admin@campusflow.edu', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', 'ADMIN', NULL);

-- 3. SEED 5 VENDORS
-- Vendor 1 -> KCE Canteen 1
INSERT INTO users (full_name, email, password_hash, role, college_id)
VALUES ('KCE Main Canteen Vendor', 'vendor1.kce@kce.ac.in', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', 'VENDOR', 1);

-- Vendor 2 -> KCE Canteen 2
INSERT INTO users (full_name, email, password_hash, role, college_id)
VALUES ('KCE Food Court Vendor', 'vendor2.kce@kce.ac.in', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', 'VENDOR', 1);

-- Vendor 3 -> KIT Canteen 1
INSERT INTO users (full_name, email, password_hash, role, college_id)
VALUES ('KIT Central Canteen Vendor', 'vendor1.kit@kit.ac.in', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', 'VENDOR', 2);

-- Vendor 4 -> KAHE Canteen 1
INSERT INTO users (full_name, email, password_hash, role, college_id)
VALUES ('KAHE Main Dining Vendor', 'vendor1.kahe@kahe.edu.in', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', 'VENDOR', 3);

-- Vendor 5 -> KAHE Canteen 2
INSERT INTO users (full_name, email, password_hash, role, college_id)
VALUES ('KAHE Cafeteria Vendor', 'vendor2.kahe@kahe.edu.in', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', 'VENDOR', 3);

-- 4. SEED 5 CANTEENS
INSERT INTO canteens (college_id, name, location_desc, vendor_user_id, is_active)
VALUES (1, 'KCE Canteen 1', 'Main Block Ground Floor, North Wing', 2, 1);

INSERT INTO canteens (college_id, name, location_desc, vendor_user_id, is_active)
VALUES (1, 'KCE Canteen 2', 'Mechanical Block Food Court', 3, 1);

INSERT INTO canteens (college_id, name, location_desc, vendor_user_id, is_active)
VALUES (2, 'KIT Canteen 1', 'Central Campus Dining Plaza', 4, 1);

INSERT INTO canteens (college_id, name, location_desc, vendor_user_id, is_active)
VALUES (3, 'KAHE Canteen 1', 'Block B Student Center', 5, 1);

INSERT INTO canteens (college_id, name, location_desc, vendor_user_id, is_active)
VALUES (3, 'KAHE Canteen 2', 'South Gate Express Cafeteria', 6, 1);

-- 5. SEED DEMO STUDENTS
INSERT INTO users (full_name, email, password_hash, role, college_id)
VALUES ('Shalini S (KCE)', 'shalini@kce.ac.in', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', 'STUDENT', 1);

INSERT INTO users (full_name, email, password_hash, role, college_id)
VALUES ('Aravind Kumar (KCE)', 'aravind@kce.ac.in', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', 'STUDENT', 1);

INSERT INTO users (full_name, email, password_hash, role, college_id)
VALUES ('Priya Dharshini (KIT)', 'priya@kit.ac.in', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', 'STUDENT', 2);

INSERT INTO users (full_name, email, password_hash, role, college_id)
VALUES ('Vignesh R (KAHE)', 'vignesh@kahe.edu.in', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', 'STUDENT', 3);

-- 6. SEED FOOD & SNACK ITEMS FOR CANTEEN 1 (KCE Canteen 1)
INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (1, 'Chicken Rice', 'FOOD', 90.00, 1, 'Fragrant seasoned basmati rice served with spiced chicken & gravy');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (1, 'Fried Rice', 'FOOD', 75.00, 1, 'Wok-tossed aromatic rice with fresh vegetables & soy glaze');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (1, 'Chicken Noodles', 'FOOD', 85.00, 1, 'Stir-fried noodles with shredded chicken and oriental sauces');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (1, 'Veg Meals Thali', 'FOOD', 60.00, 1, 'Traditional south Indian meals with sambar, rasam, kootu & appalam');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (1, 'Egg Biryani', 'FOOD', 70.00, 1, 'Flavorful dum biryani served with two eggs and raita');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (1, 'Crispy Samosa (2 pcs)', 'SNACK', 25.00, 1, 'Golden pastry pockets stuffed with spiced potato & mint chutney');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (1, 'Egg Puffs', 'SNACK', 20.00, 1, 'Flaky puff pastry baked with spiced boiled egg masala');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (1, 'Veg Grilled Sandwich', 'SNACK', 45.00, 1, 'Toasted artisan bread with cheese, cucumber, tomato & mint');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (1, 'Pani Puri Platter', 'SNACK', 35.00, 1, 'Crispy semolina spheres with spicy mint water & sweet tamarind');

-- SEED ITEMS FOR CANTEEN 2 (KCE Canteen 2)
INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (2, 'Chicken Biryani', 'FOOD', 110.00, 1, 'Authentic Seeraga Samba chicken biryani');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (2, 'Paneer Butter Masala with Roti', 'FOOD', 80.00, 1, '3 Whole wheat rotis with creamy paneer gravy');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (2, 'Veg Fried Rice', 'FOOD', 70.00, 1, 'Wok-tossed vegetables and rice');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (2, 'Chicken Cutlet', 'SNACK', 30.00, 1, 'Crisp crumb-coated chicken patties');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (2, 'Veg Puffs', 'SNACK', 18.00, 1, 'Flaky pastry stuffed with mixed vegetables');

-- SEED ITEMS FOR KIT CANTEEN 1
INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (3, 'Chicken Fried Rice', 'FOOD', 85.00, 1, 'Spicy tossed rice with tender chicken chunks');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (3, 'Curd Rice & Pickle', 'FOOD', 45.00, 1, 'Cooling curd rice tempered with mustard & curry leaves');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (3, 'Aloo Samosa', 'SNACK', 20.00, 1, 'Hot potato stuffed samosa');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (3, 'Paneer Roll', 'SNACK', 50.00, 1, 'Spiced paneer roll wrapped in rumali roti');

-- SEED ITEMS FOR KAHE CANTEEN 1 & 2
INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (4, 'Malabar Chicken Parotta', 'FOOD', 95.00, 1, '2 Flaky parottas with authentic Malabar chicken curry');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (4, 'South Indian Veg Meals', 'FOOD', 65.00, 1, 'Unlimited rice with variety of traditional curries');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (4, 'Hot Banana Fritters (Pazham Pori)', 'SNACK', 25.00, 1, 'Crisp golden sweet plantain fritters');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (5, 'Egg Kothu Parotta', 'FOOD', 75.00, 1, 'Shredded parotta scrambled with eggs, onions & salna');

INSERT INTO food_items (canteen_id, name, category, price, is_available, description)
VALUES (5, 'Masala Tea & Medu Vada', 'SNACK', 30.00, 1, 'Crispy lentil donut with ginger cardamom chai');

-- ====================================================================
-- 7. SEED ACTIVE TOKENS & QUEUES (KCE Canteen 1)
-- ====================================================================

-- Token #124 (Distributed)
INSERT INTO token_orders (token_number, canteen_id, student_id, food_item_id, quantity, total_amount, status, called_at, distributed_at, created_at)
VALUES (124, 1, 7, 1, 1, 90.00, 'DISTRIBUTED', CURRENT_TIMESTAMP - INTERVAL '15' MINUTE, CURRENT_TIMESTAMP - INTERVAL '10' MINUTE, CURRENT_TIMESTAMP - INTERVAL '25' MINUTE);

-- Token #125 (Distributed)
INSERT INTO token_orders (token_number, canteen_id, student_id, food_item_id, quantity, total_amount, status, called_at, distributed_at, created_at)
VALUES (125, 1, 8, 2, 1, 75.00, 'DISTRIBUTED', CURRENT_TIMESTAMP - INTERVAL '10' MINUTE, CURRENT_TIMESTAMP - INTERVAL '6' MINUTE, CURRENT_TIMESTAMP - INTERVAL '20' MINUTE);

-- Token #126 (NEXT / CALLED - Currently within 2-minute arrival window)
INSERT INTO token_orders (token_number, canteen_id, student_id, food_item_id, quantity, total_amount, status, called_at, created_at)
VALUES (126, 1, 7, 6, 2, 50.00, 'NEXT', CURRENT_TIMESTAMP - INTERVAL '35' SECOND, CURRENT_TIMESTAMP - INTERVAL '12' MINUTE);

-- Token #127 (WAITING - Shalini's Token, 1 person ahead)
INSERT INTO token_orders (token_number, canteen_id, student_id, food_item_id, quantity, total_amount, status, created_at)
VALUES (127, 1, 7, 1, 1, 90.00, 'WAITING', CURRENT_TIMESTAMP - INTERVAL '8' MINUTE);

-- Token #128 (WAITING)
INSERT INTO token_orders (token_number, canteen_id, student_id, food_item_id, quantity, total_amount, status, created_at)
VALUES (128, 1, 8, 3, 1, 85.00, 'WAITING', CURRENT_TIMESTAMP - INTERVAL '5' MINUTE);

-- Token #129 (WAITING)
INSERT INTO token_orders (token_number, canteen_id, student_id, food_item_id, quantity, total_amount, status, created_at)
VALUES (129, 1, 8, 7, 1, 20.00, 'WAITING', CURRENT_TIMESTAMP - INTERVAL '3' MINUTE);

-- Token #130 (WAITING)
INSERT INTO token_orders (token_number, canteen_id, student_id, food_item_id, quantity, total_amount, status, created_at)
VALUES (130, 1, 7, 8, 1, 45.00, 'WAITING', CURRENT_TIMESTAMP - INTERVAL '1' MINUTE);

-- Cancelled token demo record
INSERT INTO token_orders (token_number, canteen_id, student_id, food_item_id, quantity, total_amount, status, cancelled_at, created_at)
VALUES (123, 1, 8, 2, 1, 75.00, 'CANCELLED', CURRENT_TIMESTAMP - INTERVAL '30' MINUTE, CURRENT_TIMESTAMP - INTERVAL '35' MINUTE);

-- ====================================================================
-- 8. SEED REALISTIC HISTORICAL ORDERS FOR AI MODULES (Today & Past Days)
-- Supports AI Hot-Sales, AI Demand Prediction & AI Queue Insights
-- ====================================================================

-- Chicken Rice: 87 orders today
-- Fried Rice: 71 orders today
-- Noodles: 64 orders today
-- Samosa: 93 orders today
-- Puffs: 76 orders today
-- Sandwich: 61 orders today

-- Insert batch historical distributed tokens
BEGIN
  -- 85 more Chicken Rice (Food Item 1)
  FOR i IN 1..85 LOOP
    INSERT INTO token_orders (token_number, canteen_id, student_id, food_item_id, quantity, total_amount, status, distributed_at, created_at)
    VALUES (i, 1, 7, 1, 1, 90.00, 'DISTRIBUTED', 
            TRUNC(CURRENT_TIMESTAMP) + NUMTODSINTERVAL(11 + (i * 3 / 60), 'HOUR'),
            TRUNC(CURRENT_TIMESTAMP) + NUMTODSINTERVAL(11 + (i * 3 / 60) - 0.2, 'HOUR'));
  END LOOP;

  -- 70 Fried Rice (Food Item 2)
  FOR i IN 1..70 LOOP
    INSERT INTO token_orders (token_number, canteen_id, student_id, food_item_id, quantity, total_amount, status, distributed_at, created_at)
    VALUES (100 + i, 1, 8, 2, 1, 75.00, 'DISTRIBUTED', 
            TRUNC(CURRENT_TIMESTAMP) + NUMTODSINTERVAL(12 + (i * 2.5 / 60), 'HOUR'),
            TRUNC(CURRENT_TIMESTAMP) + NUMTODSINTERVAL(12 + (i * 2.5 / 60) - 0.2, 'HOUR'));
  END LOOP;

  -- 64 Chicken Noodles (Food Item 3)
  FOR i IN 1..64 LOOP
    INSERT INTO token_orders (token_number, canteen_id, student_id, food_item_id, quantity, total_amount, status, distributed_at, created_at)
    VALUES (200 + i, 1, 7, 3, 1, 85.00, 'DISTRIBUTED', 
            TRUNC(CURRENT_TIMESTAMP) + NUMTODSINTERVAL(12.5 + (i * 2 / 60), 'HOUR'),
            TRUNC(CURRENT_TIMESTAMP) + NUMTODSINTERVAL(12.5 + (i * 2 / 60) - 0.2, 'HOUR'));
  END LOOP;

  -- 92 Samosa (Food Item 6)
  FOR i IN 1..92 LOOP
    INSERT INTO token_orders (token_number, canteen_id, student_id, food_item_id, quantity, total_amount, status, distributed_at, created_at)
    VALUES (300 + i, 1, 8, 6, 1, 25.00, 'DISTRIBUTED', 
            TRUNC(CURRENT_TIMESTAMP) + NUMTODSINTERVAL(10 + (i * 3 / 60), 'HOUR'),
            TRUNC(CURRENT_TIMESTAMP) + NUMTODSINTERVAL(10 + (i * 3 / 60) - 0.15, 'HOUR'));
  END LOOP;

  -- 75 Puffs (Food Item 7)
  FOR i IN 1..75 LOOP
    INSERT INTO token_orders (token_number, canteen_id, student_id, food_item_id, quantity, total_amount, status, distributed_at, created_at)
    VALUES (400 + i, 1, 7, 7, 1, 20.00, 'DISTRIBUTED', 
            TRUNC(CURRENT_TIMESTAMP) + NUMTODSINTERVAL(15 + (i * 2 / 60), 'HOUR'),
            TRUNC(CURRENT_TIMESTAMP) + NUMTODSINTERVAL(15 + (i * 2 / 60) - 0.15, 'HOUR'));
  END LOOP;

  -- 60 Sandwich (Food Item 8)
  FOR i IN 1..60 LOOP
    INSERT INTO token_orders (token_number, canteen_id, student_id, food_item_id, quantity, total_amount, status, distributed_at, created_at)
    VALUES (500 + i, 1, 8, 8, 1, 45.00, 'DISTRIBUTED', 
            TRUNC(CURRENT_TIMESTAMP) + NUMTODSINTERVAL(15.5 + (i * 2 / 60), 'HOUR'),
            TRUNC(CURRENT_TIMESTAMP) + NUMTODSINTERVAL(15.5 + (i * 2 / 60) - 0.15, 'HOUR'));
  END LOOP;
END;
/

COMMIT;
