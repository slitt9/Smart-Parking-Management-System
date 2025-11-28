-- ============================================
-- Smart Parking Management System
-- Database Schema (DDL)
-- Team 74
-- ============================================

-- Drop tables in reverse dependency order (if they exist)
-- This ensures foreign key constraints don't prevent dropping

DROP TABLE ticket CASCADE CONSTRAINTS;
DROP TABLE sensor CASCADE CONSTRAINTS;
DROP TABLE vehicle CASCADE CONSTRAINTS;
DROP TABLE parking_pass CASCADE CONSTRAINTS;
DROP TABLE "level" CASCADE CONSTRAINTS;
DROP TABLE parkade CASCADE CONSTRAINTS;
DROP TABLE user_table CASCADE CONSTRAINTS;

-- ============================================
-- Table: parkade
-- Responsible: Gurik
-- ============================================
CREATE TABLE parkade (
    parkade_id NUMBER PRIMARY KEY,
    name VARCHAR2(100) NOT NULL,
    address VARCHAR2(200) NOT NULL,
    total_spots NUMBER NOT NULL,
    CONSTRAINT parkade_total_spots_check CHECK (total_spots > 0)
);

-- ============================================
-- Table: level
-- Responsible: Gurik
-- ============================================
CREATE TABLE "level" (
    level_id NUMBER PRIMARY KEY,
    parkade_id NUMBER NOT NULL,
    level_number NUMBER NOT NULL,
    total_spots NUMBER NOT NULL,
    CONSTRAINT level_parkade_fk FOREIGN KEY (parkade_id) REFERENCES parkade(parkade_id) ON DELETE CASCADE,
    CONSTRAINT level_total_spots_check CHECK (total_spots > 0),
    CONSTRAINT level_unique_parkade_level UNIQUE (parkade_id, level_number)
);

-- ============================================
-- Table: user_table
-- Responsible: Sahil
-- Note: Using user_table because USER is a reserved word in Oracle
-- ============================================
CREATE TABLE user_table (
    user_id NUMBER PRIMARY KEY,
    username VARCHAR2(50) NOT NULL UNIQUE,
    email VARCHAR2(100) NOT NULL UNIQUE,
    first_name VARCHAR2(50) NOT NULL,
    last_name VARCHAR2(50) NOT NULL,
    phone_number VARCHAR2(20),
    registration_date DATE DEFAULT SYSDATE NOT NULL
);

-- ============================================
-- Table: parking_pass
-- Responsible: Sahil
-- ============================================
CREATE TABLE parking_pass (
    pass_id NUMBER PRIMARY KEY,
    user_id NUMBER NOT NULL,
    pass_type VARCHAR2(20) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    is_active CHAR(1) DEFAULT 'Y' NOT NULL,
    CONSTRAINT parking_pass_user_fk FOREIGN KEY (user_id) REFERENCES user_table(user_id) ON DELETE CASCADE,
    CONSTRAINT parking_pass_type_check CHECK (pass_type IN ('DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY')),
    CONSTRAINT parking_pass_active_check CHECK (is_active IN ('Y', 'N')),
    CONSTRAINT parking_pass_date_check CHECK (end_date >= start_date)
);

-- ============================================
-- Table: vehicle
-- Responsible: Kabir
-- ============================================
CREATE TABLE vehicle (
    vehicle_id NUMBER PRIMARY KEY,
    user_id NUMBER NOT NULL,
    license_plate VARCHAR2(20) NOT NULL UNIQUE,
    make VARCHAR2(50),
    model VARCHAR2(50),
    color VARCHAR2(30),
    registration_date DATE DEFAULT SYSDATE NOT NULL,
    CONSTRAINT vehicle_user_fk FOREIGN KEY (user_id) REFERENCES user_table(user_id) ON DELETE CASCADE
);

-- ============================================
-- Table: ticket
-- Responsible: Kabir
-- ============================================
CREATE TABLE ticket (
    ticket_id NUMBER PRIMARY KEY,
    vehicle_id NUMBER NOT NULL,
    parkade_id NUMBER NOT NULL,
    level_id NUMBER,
    issue_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    violation_type VARCHAR2(50) NOT NULL,
    fine_amount NUMBER(10, 2) NOT NULL,
    is_paid CHAR(1) DEFAULT 'N' NOT NULL,
    CONSTRAINT ticket_vehicle_fk FOREIGN KEY (vehicle_id) REFERENCES vehicle(vehicle_id) ON DELETE CASCADE,
    CONSTRAINT ticket_parkade_fk FOREIGN KEY (parkade_id) REFERENCES parkade(parkade_id) ON DELETE CASCADE,
    CONSTRAINT ticket_level_fk FOREIGN KEY (level_id) REFERENCES "level"(level_id) ON DELETE SET NULL,
    CONSTRAINT ticket_fine_check CHECK (fine_amount >= 0),
    CONSTRAINT ticket_paid_check CHECK (is_paid IN ('Y', 'N'))
);

-- ============================================
-- Table: sensor
-- Responsible: Kabir
-- ============================================
CREATE TABLE sensor (
    sensor_id NUMBER PRIMARY KEY,
    parkade_id NUMBER NOT NULL,
    level_id NUMBER NOT NULL,
    spot_number NUMBER NOT NULL,
    is_occupied CHAR(1) DEFAULT 'N' NOT NULL,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT sensor_parkade_fk FOREIGN KEY (parkade_id) REFERENCES parkade(parkade_id) ON DELETE CASCADE,
    CONSTRAINT sensor_level_fk FOREIGN KEY (level_id) REFERENCES "level"(level_id) ON DELETE CASCADE,
    CONSTRAINT sensor_occupied_check CHECK (is_occupied IN ('Y', 'N')),
    CONSTRAINT sensor_unique_spot UNIQUE (parkade_id, level_id, spot_number)
);

-- ============================================
-- Indexes for better query performance
-- ============================================
CREATE INDEX idx_parking_pass_user ON parking_pass(user_id);
CREATE INDEX idx_parking_pass_active ON parking_pass(is_active);
CREATE INDEX idx_vehicle_user ON vehicle(user_id);
CREATE INDEX idx_ticket_vehicle ON ticket(vehicle_id);
CREATE INDEX idx_ticket_parkade ON ticket(parkade_id);
CREATE INDEX idx_sensor_parkade_level ON sensor(parkade_id, level_id);
CREATE INDEX idx_sensor_occupied ON sensor(is_occupied);

