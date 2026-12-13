-- ====================================================================
-- CampusFlow: AI-Powered Multi-College Digital Canteen Token System
-- Oracle AI Database 26ai Free Schema Definition
-- Compatible with Oracle SQL Developer
-- ====================================================================

-- 1. DROP EXISTING OBJECTS (in reverse dependency order)
BEGIN
   EXECUTE IMMEDIATE 'DROP TABLE token_orders CASCADE CONSTRAINTS';
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -942 THEN RAISE; END IF;
END;
/

BEGIN
   EXECUTE IMMEDIATE 'DROP TABLE food_items CASCADE CONSTRAINTS';
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -942 THEN RAISE; END IF;
END;
/

BEGIN
   EXECUTE IMMEDIATE 'DROP TABLE canteens CASCADE CONSTRAINTS';
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -942 THEN RAISE; END IF;
END;
/

BEGIN
   EXECUTE IMMEDIATE 'DROP TABLE users CASCADE CONSTRAINTS';
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -942 THEN RAISE; END IF;
END;
/

BEGIN
   EXECUTE IMMEDIATE 'DROP TABLE colleges CASCADE CONSTRAINTS';
EXCEPTION WHEN OTHERS THEN IF SQLCODE != -942 THEN RAISE; END IF;
END;
/

-- ====================================================================
-- 2. CREATE TABLES WITH ORACLE SYNTAX
-- ====================================================================

-- COLLEGES TABLE
CREATE TABLE colleges (
    id                  NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    code                VARCHAR2(20) NOT NULL UNIQUE,
    name                VARCHAR2(150) NOT NULL,
    email_domain        VARCHAR2(100) NOT NULL UNIQUE,
    address             VARCHAR2(255),
    created_at          TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- USERS TABLE (Students, Vendors, Admins)
CREATE TABLE users (
    id                  NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name           VARCHAR2(120) NOT NULL,
    email               VARCHAR2(120) NOT NULL UNIQUE,
    password_hash       VARCHAR2(255) NOT NULL,
    role                VARCHAR2(20) NOT NULL,
    college_id          NUMBER,
    created_at          TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT chk_user_role CHECK (role IN ('STUDENT', 'VENDOR', 'ADMIN')),
    CONSTRAINT fk_users_college FOREIGN KEY (college_id) REFERENCES colleges(id) ON DELETE CASCADE
);

-- CANTEENS TABLE
CREATE TABLE canteens (
    id                  NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    college_id          NUMBER NOT NULL,
    name                VARCHAR2(120) NOT NULL,
    location_desc       VARCHAR2(255),
    vendor_user_id      NUMBER UNIQUE,
    is_active           NUMBER(1) DEFAULT 1 NOT NULL,
    created_at          TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT chk_canteen_active CHECK (is_active IN (0, 1)),
    CONSTRAINT fk_canteen_college FOREIGN KEY (college_id) REFERENCES colleges(id) ON DELETE CASCADE,
    CONSTRAINT fk_canteen_vendor FOREIGN KEY (vendor_user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- FOOD ITEMS TABLE
CREATE TABLE food_items (
    id                  NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    canteen_id          NUMBER NOT NULL,
    name                VARCHAR2(120) NOT NULL,
    category            VARCHAR2(20) NOT NULL,
    price               NUMBER(10, 2) NOT NULL,
    is_available        NUMBER(1) DEFAULT 1 NOT NULL,
    image_url           VARCHAR2(500),
    description         VARCHAR2(300),
    created_at          TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at          TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT chk_food_category CHECK (category IN ('FOOD', 'SNACK')),
    CONSTRAINT chk_food_avail CHECK (is_available IN (0, 1)),
    CONSTRAINT fk_food_canteen FOREIGN KEY (canteen_id) REFERENCES canteens(id) ON DELETE CASCADE
);

-- TOKEN ORDERS TABLE (Core FCFS Token & Order Records)
CREATE TABLE token_orders (
    id                  NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    token_number        NUMBER(10) NOT NULL,
    canteen_id          NUMBER NOT NULL,
    student_id          NUMBER NOT NULL,
    food_item_id        NUMBER NOT NULL,
    quantity            NUMBER(5) DEFAULT 1 NOT NULL,
    total_amount        NUMBER(10, 2) NOT NULL,
    status              VARCHAR2(20) DEFAULT 'WAITING' NOT NULL,
    called_at           TIMESTAMP NULL,
    distributed_at      TIMESTAMP NULL,
    cancelled_at        TIMESTAMP NULL,
    created_at          TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT chk_token_status CHECK (status IN ('WAITING', 'NEXT', 'DISTRIBUTED', 'CANCELLED')),
    CONSTRAINT fk_token_canteen FOREIGN KEY (canteen_id) REFERENCES canteens(id) ON DELETE CASCADE,
    CONSTRAINT fk_token_student FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_token_food FOREIGN KEY (food_item_id) REFERENCES food_items(id) ON DELETE CASCADE
);

-- ====================================================================
-- 3. CREATE PERFORMANCE & QUEUE QUERY INDEXES
-- ====================================================================

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_college ON users(college_id);
CREATE INDEX idx_canteens_college ON canteens(college_id);
CREATE INDEX idx_food_canteen ON food_items(canteen_id);
CREATE INDEX idx_food_avail ON food_items(canteen_id, is_available);
CREATE INDEX idx_token_canteen_status ON token_orders(canteen_id, status);
CREATE INDEX idx_token_student ON token_orders(student_id);
CREATE INDEX idx_token_called_at ON token_orders(status, called_at);
CREATE INDEX idx_token_created_at ON token_orders(canteen_id, created_at);

COMMENT ON TABLE colleges IS 'Stores institutions like KCE, KIT, KAHE';
COMMENT ON TABLE users IS 'CampusFlow users with institutional email domain binding';
COMMENT ON TABLE canteens IS 'Physical canteens associated with colleges';
COMMENT ON TABLE food_items IS 'Food & snack catalog managed by vendors';
COMMENT ON TABLE token_orders IS 'FCFS digital tokens with 2-minute arrival rule tracking';

COMMIT;
