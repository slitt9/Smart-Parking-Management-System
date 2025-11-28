<<<<<<< HEAD
-- ============================================
-- Smart Parking Management System
-- Sample Data (INSERT statements)
-- Team 74
-- ============================================
-- Insert data in order respecting foreign key dependencies

-- ============================================
-- Parkades
-- ============================================
INSERT INTO parkade (parkade_id, name, address, total_spots) VALUES (1, 'Main Campus Parkade', '123 University Blvd', 500);
INSERT INTO parkade (parkade_id, name, address, total_spots) VALUES (2, 'Student Union Parkade', '456 Student Way', 300);
INSERT INTO parkade (parkade_id, name, address, total_spots) VALUES (3, 'Library Parkade', '789 Library Lane', 200);

-- ============================================
-- Levels
-- ============================================
-- Main Campus Parkade levels
INSERT INTO "level" (level_id, parkade_id, level_number, total_spots) VALUES (1, 1, 1, 100);
INSERT INTO "level" (level_id, parkade_id, level_number, total_spots) VALUES (2, 1, 2, 150);
INSERT INTO "level" (level_id, parkade_id, level_number, total_spots) VALUES (3, 1, 3, 150);
INSERT INTO "level" (level_id, parkade_id, level_number, total_spots) VALUES (4, 1, 4, 100);

-- Student Union Parkade levels
INSERT INTO "level" (level_id, parkade_id, level_number, total_spots) VALUES (5, 2, 1, 100);
INSERT INTO "level" (level_id, parkade_id, level_number, total_spots) VALUES (6, 2, 2, 100);
INSERT INTO "level" (level_id, parkade_id, level_number, total_spots) VALUES (7, 2, 3, 100);

-- Library Parkade levels
INSERT INTO "level" (level_id, parkade_id, level_number, total_spots) VALUES (8, 3, 1, 100);
INSERT INTO "level" (level_id, parkade_id, level_number, total_spots) VALUES (9, 3, 2, 100);

-- ============================================
-- Users
-- ============================================
INSERT INTO user_table (user_id, username, email, first_name, last_name, phone_number, registration_date) 
VALUES (1, 'john_doe', 'john.doe@email.com', 'John', 'Doe', '604-555-0101', TO_DATE('2024-01-15', 'YYYY-MM-DD'));

INSERT INTO user_table (user_id, username, email, first_name, last_name, phone_number, registration_date) 
VALUES (2, 'jane_smith', 'jane.smith@email.com', 'Jane', 'Smith', '604-555-0102', TO_DATE('2024-02-01', 'YYYY-MM-DD'));

INSERT INTO user_table (user_id, username, email, first_name, last_name, phone_number, registration_date) 
VALUES (3, 'bob_wilson', 'bob.wilson@email.com', 'Bob', 'Wilson', '604-555-0103', TO_DATE('2024-02-15', 'YYYY-MM-DD'));

INSERT INTO user_table (user_id, username, email, first_name, last_name, phone_number, registration_date) 
VALUES (4, 'alice_brown', 'alice.brown@email.com', 'Alice', 'Brown', '604-555-0104', TO_DATE('2024-03-01', 'YYYY-MM-DD'));

INSERT INTO user_table (user_id, username, email, first_name, last_name, phone_number, registration_date) 
VALUES (5, 'charlie_davis', 'charlie.davis@email.com', 'Charlie', 'Davis', '604-555-0105', TO_DATE('2024-03-15', 'YYYY-MM-DD'));

-- ============================================
-- Parking Passes
-- ============================================
INSERT INTO parking_pass (pass_id, user_id, pass_type, start_date, end_date, is_active) 
VALUES (1, 1, 'MONTHLY', TO_DATE('2024-11-01', 'YYYY-MM-DD'), TO_DATE('2024-11-30', 'YYYY-MM-DD'), 'Y');

INSERT INTO parking_pass (pass_id, user_id, pass_type, start_date, end_date, is_active) 
VALUES (2, 2, 'YEARLY', TO_DATE('2024-01-01', 'YYYY-MM-DD'), TO_DATE('2024-12-31', 'YYYY-MM-DD'), 'Y');

INSERT INTO parking_pass (pass_id, user_id, pass_type, start_date, end_date, is_active) 
VALUES (3, 3, 'WEEKLY', TO_DATE('2024-11-04', 'YYYY-MM-DD'), TO_DATE('2024-11-10', 'YYYY-MM-DD'), 'Y');

INSERT INTO parking_pass (pass_id, user_id, pass_type, start_date, end_date, is_active) 
VALUES (4, 4, 'MONTHLY', TO_DATE('2024-10-01', 'YYYY-MM-DD'), TO_DATE('2024-10-31', 'YYYY-MM-DD'), 'N');

INSERT INTO parking_pass (pass_id, user_id, pass_type, start_date, end_date, is_active) 
VALUES (5, 5, 'DAILY', TO_DATE('2024-11-05', 'YYYY-MM-DD'), TO_DATE('2024-11-05', 'YYYY-MM-DD'), 'Y');

-- ============================================
-- Vehicles
-- ============================================
INSERT INTO vehicle (vehicle_id, user_id, license_plate, make, model, color, registration_date) 
VALUES (1, 1, 'ABC-1234', 'Toyota', 'Camry', 'Blue', TO_DATE('2024-01-20', 'YYYY-MM-DD'));

INSERT INTO vehicle (vehicle_id, user_id, license_plate, make, model, color, registration_date) 
VALUES (2, 2, 'XYZ-5678', 'Honda', 'Civic', 'Red', TO_DATE('2024-02-05', 'YYYY-MM-DD'));

INSERT INTO vehicle (vehicle_id, user_id, license_plate, make, model, color, registration_date) 
VALUES (3, 3, 'DEF-9012', 'Ford', 'F-150', 'Black', TO_DATE('2024-02-20', 'YYYY-MM-DD'));

INSERT INTO vehicle (vehicle_id, user_id, license_plate, make, model, color, registration_date) 
VALUES (4, 4, 'GHI-3456', 'Tesla', 'Model 3', 'White', TO_DATE('2024-03-05', 'YYYY-MM-DD'));

INSERT INTO vehicle (vehicle_id, user_id, license_plate, make, model, color, registration_date) 
VALUES (5, 5, 'JKL-7890', 'BMW', '3 Series', 'Silver', TO_DATE('2024-03-20', 'YYYY-MM-DD'));

INSERT INTO vehicle (vehicle_id, user_id, license_plate, make, model, color, registration_date) 
VALUES (6, 1, 'MNO-2468', 'Nissan', 'Altima', 'Green', TO_DATE('2024-04-01', 'YYYY-MM-DD'));

-- ============================================
-- Tickets
-- ============================================
INSERT INTO ticket (ticket_id, vehicle_id, parkade_id, level_id, issue_time, violation_type, fine_amount, is_paid) 
VALUES (1, 1, 1, 1, TIMESTAMP '2024-11-05 09:30:00', 'Expired Pass', 50.00, 'N');

INSERT INTO ticket (ticket_id, vehicle_id, parkade_id, level_id, issue_time, violation_type, fine_amount, is_paid) 
VALUES (2, 3, 2, 5, TIMESTAMP '2024-11-05 14:15:00', 'No Valid Pass', 75.00, 'Y');

INSERT INTO ticket (ticket_id, vehicle_id, parkade_id, level_id, issue_time, violation_type, fine_amount, is_paid) 
VALUES (3, 4, 1, 2, TIMESTAMP '2024-11-06 08:00:00', 'Wrong Parking Spot', 25.00, 'N');

INSERT INTO ticket (ticket_id, vehicle_id, parkade_id, level_id, issue_time, violation_type, fine_amount, is_paid) 
VALUES (4, 2, 3, 8, TIMESTAMP '2024-11-06 12:30:00', 'Expired Pass', 50.00, 'N');

-- ============================================
-- Sensors
-- ============================================
-- Main Campus Parkade Level 1 sensors (sample)
INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (1, 1, 1, 1, 'Y', TIMESTAMP '2024-11-05 10:00:00');

INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (2, 1, 1, 2, 'N', TIMESTAMP '2024-11-05 10:00:00');

INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (3, 1, 1, 3, 'Y', TIMESTAMP '2024-11-05 10:00:00');

INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (4, 1, 1, 4, 'N', TIMESTAMP '2024-11-05 10:00:00');

INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (5, 1, 1, 5, 'Y', TIMESTAMP '2024-11-05 10:00:00');

-- Main Campus Parkade Level 2 sensors (sample)
INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (6, 1, 2, 1, 'N', TIMESTAMP '2024-11-05 10:00:00');

INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (7, 1, 2, 2, 'Y', TIMESTAMP '2024-11-05 10:00:00');

INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (8, 1, 2, 3, 'N', TIMESTAMP '2024-11-05 10:00:00');

-- Student Union Parkade Level 1 sensors (sample)
INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (9, 2, 5, 1, 'Y', TIMESTAMP '2024-11-05 10:00:00');

INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (10, 2, 5, 2, 'N', TIMESTAMP '2024-11-05 10:00:00');

-- Library Parkade Level 1 sensors (sample)
INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (11, 3, 8, 1, 'Y', TIMESTAMP '2024-11-05 10:00:00');

INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (12, 3, 8, 2, 'N', TIMESTAMP '2024-11-05 10:00:00');

COMMIT;

=======
-- ============================================
-- Smart Parking Management System
-- Sample Data (INSERT statements)
-- Team 74
-- ============================================
-- Insert data in order respecting foreign key dependencies

-- ============================================
-- Parkades
-- ============================================
INSERT INTO parkade (parkade_id, name, address, total_spots) VALUES (1, 'Main Campus Parkade', '123 University Blvd', 500);
INSERT INTO parkade (parkade_id, name, address, total_spots) VALUES (2, 'Student Union Parkade', '456 Student Way', 300);
INSERT INTO parkade (parkade_id, name, address, total_spots) VALUES (3, 'Library Parkade', '789 Library Lane', 200);

-- ============================================
-- Levels
-- ============================================
-- Main Campus Parkade levels
INSERT INTO level (level_id, parkade_id, level_number, total_spots) VALUES (1, 1, 1, 100);
INSERT INTO level (level_id, parkade_id, level_number, total_spots) VALUES (2, 1, 2, 150);
INSERT INTO level (level_id, parkade_id, level_number, total_spots) VALUES (3, 1, 3, 150);
INSERT INTO level (level_id, parkade_id, level_number, total_spots) VALUES (4, 1, 4, 100);

-- Student Union Parkade levels
INSERT INTO level (level_id, parkade_id, level_number, total_spots) VALUES (5, 2, 1, 100);
INSERT INTO level (level_id, parkade_id, level_number, total_spots) VALUES (6, 2, 2, 100);
INSERT INTO level (level_id, parkade_id, level_number, total_spots) VALUES (7, 2, 3, 100);

-- Library Parkade levels
INSERT INTO level (level_id, parkade_id, level_number, total_spots) VALUES (8, 3, 1, 100);
INSERT INTO level (level_id, parkade_id, level_number, total_spots) VALUES (9, 3, 2, 100);

-- ============================================
-- Users
-- ============================================
INSERT INTO user_table (user_id, username, email, first_name, last_name, phone_number, registration_date) 
VALUES (1, 'john_doe', 'john.doe@email.com', 'John', 'Doe', '604-555-0101', TO_DATE('2024-01-15', 'YYYY-MM-DD'));

INSERT INTO user_table (user_id, username, email, first_name, last_name, phone_number, registration_date) 
VALUES (2, 'jane_smith', 'jane.smith@email.com', 'Jane', 'Smith', '604-555-0102', TO_DATE('2024-02-01', 'YYYY-MM-DD'));

INSERT INTO user_table (user_id, username, email, first_name, last_name, phone_number, registration_date) 
VALUES (3, 'bob_wilson', 'bob.wilson@email.com', 'Bob', 'Wilson', '604-555-0103', TO_DATE('2024-02-15', 'YYYY-MM-DD'));

INSERT INTO user_table (user_id, username, email, first_name, last_name, phone_number, registration_date) 
VALUES (4, 'alice_brown', 'alice.brown@email.com', 'Alice', 'Brown', '604-555-0104', TO_DATE('2024-03-01', 'YYYY-MM-DD'));

INSERT INTO user_table (user_id, username, email, first_name, last_name, phone_number, registration_date) 
VALUES (5, 'charlie_davis', 'charlie.davis@email.com', 'Charlie', 'Davis', '604-555-0105', TO_DATE('2024-03-15', 'YYYY-MM-DD'));

-- ============================================
-- Parking Passes
-- ============================================
INSERT INTO parking_pass (pass_id, user_id, pass_type, start_date, end_date, is_active) 
VALUES (1, 1, 'MONTHLY', TO_DATE('2024-11-01', 'YYYY-MM-DD'), TO_DATE('2024-11-30', 'YYYY-MM-DD'), 'Y');

INSERT INTO parking_pass (pass_id, user_id, pass_type, start_date, end_date, is_active) 
VALUES (2, 2, 'YEARLY', TO_DATE('2024-01-01', 'YYYY-MM-DD'), TO_DATE('2024-12-31', 'YYYY-MM-DD'), 'Y');

INSERT INTO parking_pass (pass_id, user_id, pass_type, start_date, end_date, is_active) 
VALUES (3, 3, 'WEEKLY', TO_DATE('2024-11-04', 'YYYY-MM-DD'), TO_DATE('2024-11-10', 'YYYY-MM-DD'), 'Y');

INSERT INTO parking_pass (pass_id, user_id, pass_type, start_date, end_date, is_active) 
VALUES (4, 4, 'MONTHLY', TO_DATE('2024-10-01', 'YYYY-MM-DD'), TO_DATE('2024-10-31', 'YYYY-MM-DD'), 'N');

INSERT INTO parking_pass (pass_id, user_id, pass_type, start_date, end_date, is_active) 
VALUES (5, 5, 'DAILY', TO_DATE('2024-11-05', 'YYYY-MM-DD'), TO_DATE('2024-11-05', 'YYYY-MM-DD'), 'Y');

-- ============================================
-- Vehicles
-- ============================================
INSERT INTO vehicle (vehicle_id, user_id, license_plate, make, model, color, registration_date) 
VALUES (1, 1, 'ABC-1234', 'Toyota', 'Camry', 'Blue', TO_DATE('2024-01-20', 'YYYY-MM-DD'));

INSERT INTO vehicle (vehicle_id, user_id, license_plate, make, model, color, registration_date) 
VALUES (2, 2, 'XYZ-5678', 'Honda', 'Civic', 'Red', TO_DATE('2024-02-05', 'YYYY-MM-DD'));

INSERT INTO vehicle (vehicle_id, user_id, license_plate, make, model, color, registration_date) 
VALUES (3, 3, 'DEF-9012', 'Ford', 'F-150', 'Black', TO_DATE('2024-02-20', 'YYYY-MM-DD'));

INSERT INTO vehicle (vehicle_id, user_id, license_plate, make, model, color, registration_date) 
VALUES (4, 4, 'GHI-3456', 'Tesla', 'Model 3', 'White', TO_DATE('2024-03-05', 'YYYY-MM-DD'));

INSERT INTO vehicle (vehicle_id, user_id, license_plate, make, model, color, registration_date) 
VALUES (5, 5, 'JKL-7890', 'BMW', '3 Series', 'Silver', TO_DATE('2024-03-20', 'YYYY-MM-DD'));

INSERT INTO vehicle (vehicle_id, user_id, license_plate, make, model, color, registration_date) 
VALUES (6, 1, 'MNO-2468', 'Nissan', 'Altima', 'Green', TO_DATE('2024-04-01', 'YYYY-MM-DD'));

-- ============================================
-- Tickets
-- ============================================
INSERT INTO ticket (ticket_id, vehicle_id, parkade_id, level_id, issue_time, violation_type, fine_amount, is_paid) 
VALUES (1, 1, 1, 1, TIMESTAMP '2024-11-05 09:30:00', 'Expired Pass', 50.00, 'N');

INSERT INTO ticket (ticket_id, vehicle_id, parkade_id, level_id, issue_time, violation_type, fine_amount, is_paid) 
VALUES (2, 3, 2, 5, TIMESTAMP '2024-11-05 14:15:00', 'No Valid Pass', 75.00, 'Y');

INSERT INTO ticket (ticket_id, vehicle_id, parkade_id, level_id, issue_time, violation_type, fine_amount, is_paid) 
VALUES (3, 4, 1, 2, TIMESTAMP '2024-11-06 08:00:00', 'Wrong Parking Spot', 25.00, 'N');

INSERT INTO ticket (ticket_id, vehicle_id, parkade_id, level_id, issue_time, violation_type, fine_amount, is_paid) 
VALUES (4, 2, 3, 8, TIMESTAMP '2024-11-06 12:30:00', 'Expired Pass', 50.00, 'N');

-- ============================================
-- Sensors
-- ============================================
-- Main Campus Parkade Level 1 sensors (sample)
INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (1, 1, 1, 1, 'Y', TIMESTAMP '2024-11-05 10:00:00');

INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (2, 1, 1, 2, 'N', TIMESTAMP '2024-11-05 10:00:00');

INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (3, 1, 1, 3, 'Y', TIMESTAMP '2024-11-05 10:00:00');

INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (4, 1, 1, 4, 'N', TIMESTAMP '2024-11-05 10:00:00');

INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (5, 1, 1, 5, 'Y', TIMESTAMP '2024-11-05 10:00:00');

-- Main Campus Parkade Level 2 sensors (sample)
INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (6, 1, 2, 1, 'N', TIMESTAMP '2024-11-05 10:00:00');

INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (7, 1, 2, 2, 'Y', TIMESTAMP '2024-11-05 10:00:00');

INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (8, 1, 2, 3, 'N', TIMESTAMP '2024-11-05 10:00:00');

-- Student Union Parkade Level 1 sensors (sample)
INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (9, 2, 5, 1, 'Y', TIMESTAMP '2024-11-05 10:00:00');

INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (10, 2, 5, 2, 'N', TIMESTAMP '2024-11-05 10:00:00');

-- Library Parkade Level 1 sensors (sample)
INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (11, 3, 8, 1, 'Y', TIMESTAMP '2024-11-05 10:00:00');

INSERT INTO sensor (sensor_id, parkade_id, level_id, spot_number, is_occupied, last_updated) 
VALUES (12, 3, 8, 2, 'N', TIMESTAMP '2024-11-05 10:00:00');

COMMIT;

>>>>>>> 703af9f010281750f7105f4192223753861a9052
