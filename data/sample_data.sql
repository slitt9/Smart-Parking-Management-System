-- ============================================
-- Smart Parking Management System
-- Sample Data for Milestone 4
-- ============================================

INSERT INTO "User" (userID, Email, Name) VALUES ('U000000001', 'john.doe@email.com', 'John Doe');
INSERT INTO "User" (userID, Email, Name) VALUES ('U000000002', 'jane.smith@email.com', 'Jane Smith');
INSERT INTO "User" (userID, Email, Name) VALUES ('U000000003', 'bob.wilson@email.com', 'Bob Wilson');
INSERT INTO "User" (userID, Email, Name) VALUES ('U000000004', 'alice.brown@email.com', 'Alice Brown');
INSERT INTO "User" (userID, Email, Name) VALUES ('U000000005', 'charlie.davis@email.com', 'Charlie Davis');
INSERT INTO "User" (userID, Email, Name) VALUES ('U000000006', 'eva.chen@email.com', 'Eva Chen');


INSERT INTO Parkade (ParkadeID, Name, TotalCapacity, Location, OccupiedSpots, AvailableSpots)
VALUES ('P01', 'Main Campus Parkade', 500, '123 University Blvd', 220, 280);
INSERT INTO Parkade (ParkadeID, Name, TotalCapacity, Location, OccupiedSpots, AvailableSpots)
VALUES ('P02', 'West Parkade', 300, '456 Student Way', 120, 180);
INSERT INTO Parkade (ParkadeID, Name, TotalCapacity, Location, OccupiedSpots, AvailableSpots)
VALUES ('P03', 'North Parkade', 200, '789 Library Lane', 150, 50);
INSERT INTO Parkade (ParkadeID, Name, TotalCapacity, Location, OccupiedSpots, AvailableSpots)
VALUES ('P04', 'Rose Garden', 400, '10 Tech Road', 90, 310);
INSERT INTO Parkade (ParkadeID, Name, TotalCapacity, Location, OccupiedSpots, AvailableSpots)
VALUES ('P05', 'Thunderbird Parkade', 250, '99 Thunder Ave', 60, 190);

INSERT INTO LevelsAtParkade (LevelID, ParkadeID, FloorNumber, TotalCapacity, spotsTaken)
VALUES (101, 'P01', 1, 120, 60);
INSERT INTO LevelsAtParkade (LevelID, ParkadeID, FloorNumber, TotalCapacity, spotsTaken)
VALUES (102, 'P01', 2, 180, 90);
INSERT INTO LevelsAtParkade (LevelID, ParkadeID, FloorNumber, TotalCapacity, spotsTaken)
VALUES (103, 'P01', 3, 200, 70);

INSERT INTO LevelsAtParkade (LevelID, ParkadeID, FloorNumber, TotalCapacity, spotsTaken)
VALUES (201, 'P02', 1, 150, 70);
INSERT INTO LevelsAtParkade (LevelID, ParkadeID, FloorNumber, TotalCapacity, spotsTaken)
VALUES (202, 'P02', 2, 150, 50);

INSERT INTO LevelsAtParkade (LevelID, ParkadeID, FloorNumber, TotalCapacity, spotsTaken)
VALUES (301, 'P03', 1, 100, 80);
INSERT INTO LevelsAtParkade (LevelID, ParkadeID, FloorNumber, TotalCapacity, spotsTaken)
VALUES (302, 'P03', 2, 100, 70);

INSERT INTO LevelsAtParkade (LevelID, ParkadeID, FloorNumber, TotalCapacity, spotsTaken)
VALUES (401, 'P04', 1, 200, 40);
INSERT INTO LevelsAtParkade (LevelID, ParkadeID, FloorNumber, TotalCapacity, spotsTaken)
VALUES (402, 'P04', 2, 200, 50);

INSERT INTO LevelsAtParkade (LevelID, ParkadeID, FloorNumber, TotalCapacity, spotsTaken)
VALUES (501, 'P05', 1, 250, 55);


INSERT INTO ParkingSpot (SpotID, ParkadeID, LevelID, isTaken) VALUES ('S001', 'P01', 101, 'Y');
INSERT INTO ParkingSpot (SpotID, ParkadeID, LevelID, isTaken) VALUES ('S002', 'P01', 101, 'N');
INSERT INTO ParkingSpot (SpotID, ParkadeID, LevelID, isTaken) VALUES ('S003', 'P01', 102, 'Y');
INSERT INTO ParkingSpot (SpotID, ParkadeID, LevelID, isTaken) VALUES ('S004', 'P01', 103, 'N');
INSERT INTO ParkingSpot (SpotID, ParkadeID, LevelID, isTaken) VALUES ('S005', 'P01', 103, 'Y');

INSERT INTO ParkingSpot (SpotID, ParkadeID, LevelID, isTaken) VALUES ('S006', 'P02', 201, 'N');
INSERT INTO ParkingSpot (SpotID, ParkadeID, LevelID, isTaken) VALUES ('S007', 'P02', 201, 'Y');
INSERT INTO ParkingSpot (SpotID, ParkadeID, LevelID, isTaken) VALUES ('S008', 'P02', 202, 'N');

INSERT INTO ParkingSpot (SpotID, ParkadeID, LevelID, isTaken) VALUES ('S009', 'P03', 301, 'Y');
INSERT INTO ParkingSpot (SpotID, ParkadeID, LevelID, isTaken) VALUES ('S010', 'P03', 302, 'N');

INSERT INTO ParkingSpot (SpotID, ParkadeID, LevelID, isTaken) VALUES ('S011', 'P04', 401, 'N');
INSERT INTO ParkingSpot (SpotID, ParkadeID, LevelID, isTaken) VALUES ('S012', 'P04', 402, 'Y');

INSERT INTO ParkingSpot (SpotID, ParkadeID, LevelID, isTaken) VALUES ('S013', 'P05', 501, 'N');
INSERT INTO ParkingSpot (SpotID, ParkadeID, LevelID, isTaken) VALUES ('S014', 'P05', 501, 'Y');


INSERT INTO Vehicle (LicencePlate, Type) VALUES ('ABC123', 'SEDAN');
INSERT INTO Vehicle (LicencePlate, Type) VALUES ('XYZ789', 'SUV');
INSERT INTO Vehicle (LicencePlate, Type) VALUES ('DEF456', 'TRUCK');
INSERT INTO Vehicle (LicencePlate, Type) VALUES ('GHI321', 'EV');
INSERT INTO Vehicle (LicencePlate, Type) VALUES ('JKL654', 'COUPE');
INSERT INTO Vehicle (LicencePlate, Type) VALUES ('MNO777', 'SEDAN');


INSERT INTO ParkingPassOwns (PassID, userID, VehicleType, Price, Type, IssueDate, ExpiryDate, parkadeAccess)
VALUES ('PASS000001', 'U000000001', 'SEDAN', 120, 'MONTHLY', TO_DATE('2025-11-01','YYYY-MM-DD'), TO_DATE('2025-11-30','YYYY-MM-DD'), 'P01A');
INSERT INTO ParkingPassOwns (PassID, userID, VehicleType, Price, Type, IssueDate, ExpiryDate, parkadeAccess)
VALUES ('PASS000002', 'U000000002', 'SUV', 1000, 'YEARLY', TO_DATE('2025-01-01','YYYY-MM-DD'), TO_DATE('2025-12-31','YYYY-MM-DD'), 'P02A');
INSERT INTO ParkingPassOwns (PassID, userID, VehicleType, Price, Type, IssueDate, ExpiryDate, parkadeAccess)
VALUES ('PASS000003', 'U000000003', 'TRUCK', 50, 'WEEKLY', TO_DATE('2025-11-10','YYYY-MM-DD'), TO_DATE('2025-11-16','YYYY-MM-DD'), 'P03A');
INSERT INTO ParkingPassOwns (PassID, userID, VehicleType, Price, Type, IssueDate, ExpiryDate, parkadeAccess)
VALUES ('PASS000004', 'U000000004', 'EV', 120, 'MONTHLY', TO_DATE('2025-10-01','YYYY-MM-DD'), TO_DATE('2025-10-31','YYYY-MM-DD'), 'P01B');
INSERT INTO ParkingPassOwns (PassID, userID, VehicleType, Price, Type, IssueDate, ExpiryDate, parkadeAccess)
VALUES ('PASS000005', 'U000000005', 'COUPE', 15, 'DAILY', TO_DATE('2025-11-20','YYYY-MM-DD'), TO_DATE('2025-11-20','YYYY-MM-DD'), 'P04A');
INSERT INTO ParkingPassOwns (PassID, userID, VehicleType, Price, Type, IssueDate, ExpiryDate, parkadeAccess)
VALUES ('PASS000006', 'U000000001', 'SEDAN', 15, 'DAILY', TO_DATE('2025-11-22','YYYY-MM-DD'), TO_DATE('2025-11-22','YYYY-MM-DD'), 'P05A');


INSERT INTO VehicleRegistered (PassID, LicencePlate, Type) VALUES ('PASS000001', 'ABC123', 'SEDAN');
INSERT INTO VehicleRegistered (PassID, LicencePlate, Type) VALUES ('PASS000002', 'XYZ789', 'SUV');
INSERT INTO VehicleRegistered (PassID, LicencePlate, Type) VALUES ('PASS000003', 'DEF456', 'TRUCK');
INSERT INTO VehicleRegistered (PassID, LicencePlate, Type) VALUES ('PASS000004', 'GHI321', 'EV');
INSERT INTO VehicleRegistered (PassID, LicencePlate, Type) VALUES ('PASS000005', 'JKL654', 'COUPE');
-- Same user with a second pass on a second car
INSERT INTO VehicleRegistered (PassID, LicencePlate, Type) VALUES ('PASS000006', 'MNO777', 'SEDAN');


INSERT INTO ParkingTicket (TicketID, Amount, LicencePlate, Type, ParkadeID, LevelID, SpotID, IssueTime)
VALUES ('TICK000001', 50,  'ABC123', 'Expired Pass', 'P01', 101, 'S001', TIMESTAMP '2025-11-21 09:30:00');
INSERT INTO ParkingTicket (TicketID, Amount, LicencePlate, Type, ParkadeID, LevelID, SpotID, IssueTime)
VALUES ('TICK000002', 75,  'DEF456', 'No Valid Pass', 'P02', 201, 'S007', TIMESTAMP '2025-11-21 14:15:00');
INSERT INTO ParkingTicket (TicketID, Amount, LicencePlate, Type, ParkadeID, LevelID, SpotID, IssueTime)
VALUES ('TICK000003', 25,  'GHI321', 'Wrong Spot',    'P01', 102, 'S003', TIMESTAMP '2025-11-22 08:00:00');
INSERT INTO ParkingTicket (TicketID, Amount, LicencePlate, Type, ParkadeID, LevelID, SpotID, IssueTime)
VALUES ('TICK000004', 100, 'XYZ789', 'Fire Lane',     'P03', 301, 'S009', TIMESTAMP '2025-11-22 12:30:00');
INSERT INTO ParkingTicket (TicketID, Amount, LicencePlate, Type, ParkadeID, LevelID, SpotID, IssueTime)
VALUES ('TICK000005', 40,  'JKL654', 'Overtime',      'P04', 401, 'S011', TIMESTAMP '2025-11-23 10:10:00');
INSERT INTO ParkingTicket (TicketID, Amount, LicencePlate, Type, ParkadeID, LevelID, SpotID, IssueTime)
VALUES ('TICK000006', 65,  'MNO777', 'No Valid Pass', 'P05', 501, 'S014', TIMESTAMP '2025-11-23 11:50:00');


INSERT INTO OccupancySnapshotRecorded (ParkadeID, SnapshotID, TimeStamp, AvailableCount, OccupiedCount)
VALUES ('P01', 'SNAP000001', TIMESTAMP '2025-11-21 09:00:00', 280, 220);
INSERT INTO OccupancySnapshotRecorded (ParkadeID, SnapshotID, TimeStamp, AvailableCount, OccupiedCount)
VALUES ('P01', 'SNAP000002', TIMESTAMP '2025-11-22 09:00:00', 275, 225);
INSERT INTO OccupancySnapshotRecorded (ParkadeID, SnapshotID, TimeStamp, AvailableCount, OccupiedCount)
VALUES ('P02', 'SNAP000003', TIMESTAMP '2025-11-21 09:00:00', 180, 120);
INSERT INTO OccupancySnapshotRecorded (ParkadeID, SnapshotID, TimeStamp, AvailableCount, OccupiedCount)
VALUES ('P03', 'SNAP000004', TIMESTAMP '2025-11-21 09:00:00',  50, 150);
INSERT INTO OccupancySnapshotRecorded (ParkadeID, SnapshotID, TimeStamp, AvailableCount, OccupiedCount)
VALUES ('P04', 'SNAP000005', TIMESTAMP '2025-11-21 09:00:00', 310,  90);


INSERT INTO Tracks (userID, ParkadeID) VALUES ('U000000001', 'P01');
INSERT INTO Tracks (userID, ParkadeID) VALUES ('U000000001', 'P03');
INSERT INTO Tracks (userID, ParkadeID) VALUES ('U000000002', 'P02');
INSERT INTO Tracks (userID, ParkadeID) VALUES ('U000000003', 'P01');
INSERT INTO Tracks (userID, ParkadeID) VALUES ('U000000004', 'P04');
INSERT INTO Tracks (userID, ParkadeID) VALUES ('U000000005', 'P05');


INSERT INTO ParkadeCamera (deviceID, Location, ParkadeID) VALUES ('C01', 'P01 L1 East', 'P01');
INSERT INTO ParkadeCamera (deviceID, Location, ParkadeID) VALUES ('C02', 'P01 L2 West', 'P01');
INSERT INTO ParkadeCamera (deviceID, Location, ParkadeID) VALUES ('C03', 'P02 L1 North', 'P02');
INSERT INTO ParkadeCamera (deviceID, Location, ParkadeID) VALUES ('C04', 'P03 Entry',    'P03');
INSERT INTO ParkadeCamera (deviceID, Location, ParkadeID) VALUES ('C05', 'P04 Exit',     'P04');


INSERT INTO CapturedBy (captureTime, deviceID, licencePlate)
VALUES (TIMESTAMP '2025-11-21 08:55:10', 'C01', 'ABC123');
INSERT INTO CapturedBy (captureTime, deviceID, licencePlate)
VALUES (TIMESTAMP '2025-11-21 09:05:22', 'C02', 'DEF456');
INSERT INTO CapturedBy (captureTime, deviceID, licencePlate)
VALUES (TIMESTAMP '2025-11-21 09:12:47', 'C03', 'XYZ789');
INSERT INTO CapturedBy (captureTime, deviceID, licencePlate)
VALUES (TIMESTAMP '2025-11-22 07:59:59', 'C04', 'GHI321');
INSERT INTO CapturedBy (captureTime, deviceID, licencePlate)
VALUES (TIMESTAMP '2025-11-22 10:10:10', 'C05', 'JKL654');
INSERT INTO CapturedBy (captureTime, deviceID, licencePlate)
VALUES (TIMESTAMP '2025-11-23 11:40:00', 'C03', 'MNO777');


INSERT INTO ParkadeSensor (deviceID, Location, Status, lastUpdate, ParkadeID, LevelID, SpotID)
VALUES ('S01', 'P01 L1 Row A', 'Y', TIMESTAMP '2025-11-21 09:00:00', 'P01', 101, 'S001');
INSERT INTO ParkadeSensor (deviceID, Location, Status, lastUpdate, ParkadeID, LevelID, SpotID)
VALUES ('S02', 'P01 L1 Row B', 'N', TIMESTAMP '2025-11-21 09:00:00', 'P01', 101, 'S002');
INSERT INTO ParkadeSensor (deviceID, Location, Status, lastUpdate, ParkadeID, LevelID, SpotID)
VALUES ('S03', 'P01 L2 Row C', 'Y', TIMESTAMP '2025-11-21 09:00:00', 'P01', 102, 'S003');
INSERT INTO ParkadeSensor (deviceID, Location, Status, lastUpdate, ParkadeID, LevelID, SpotID)
VALUES ('S04', 'P02 L1 Row A', 'N', TIMESTAMP '2025-11-21 09:00:00', 'P02', 201, 'S006');
INSERT INTO ParkadeSensor (deviceID, Location, Status, lastUpdate, ParkadeID, LevelID, SpotID)
VALUES ('S05', 'P03 L2 Row A', 'Y', TIMESTAMP '2025-11-22 12:00:00', 'P03', 302, 'S010');
INSERT INTO ParkadeSensor (deviceID, Location, Status, lastUpdate, ParkadeID, LevelID, SpotID)
VALUES ('S06', 'P05 L1 Row B', 'Y', TIMESTAMP '2025-11-23 11:45:00', 'P05', 501, 'S014');


INSERT INTO Employee (EmployeesID, EmployeeName, Email, PhoneNumber, ParkadeID)
VALUES (1, 'Mark Lee', 'mark.lee@parking.com', '604-555-1001', 'P01');
INSERT INTO Employee (EmployeesID, EmployeeName, Email, PhoneNumber, ParkadeID)
VALUES (2, 'Nora Kim', 'nora.kim@parking.com', '604-555-1002', 'P02');
INSERT INTO Employee (EmployeesID, EmployeeName, Email, PhoneNumber, ParkadeID)
VALUES (3, 'Oscar Patel', 'oscar.patel@parking.com', '604-555-1003', 'P03');
INSERT INTO Employee (EmployeesID, EmployeeName, Email, PhoneNumber, ParkadeID)
VALUES (4, 'Priya Shah', 'priya.shah@parking.com', '604-555-1004', 'P04');
INSERT INTO Employee (EmployeesID, EmployeeName, Email, PhoneNumber, ParkadeID)
VALUES (5, 'Quinn Rogers', 'quinn.rogers@parking.com', '604-555-1005', NULL);

COMMIT;
