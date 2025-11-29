-- RESET (drop in reverse dependency order)
DROP TABLE VehicleParked CASCADE CONSTRAINTS;
DROP TABLE CapturedBy CASCADE CONSTRAINTS;
DROP TABLE ParkingTicket CASCADE CONSTRAINTS;
DROP TABLE VehicleRegistered CASCADE CONSTRAINTS;
DROP TABLE ParkadeSensor CASCADE CONSTRAINTS;
DROP TABLE ParkadeCamera CASCADE CONSTRAINTS;
DROP TABLE OccupancySnapshotRecorded CASCADE CONSTRAINTS;
DROP TABLE ParkingSpot CASCADE CONSTRAINTS;
DROP TABLE LevelsAtParkade CASCADE CONSTRAINTS;
DROP TABLE ParkingPassOwns CASCADE CONSTRAINTS;
DROP TABLE Tracks CASCADE CONSTRAINTS;
DROP TABLE Vehicle CASCADE CONSTRAINTS;
DROP TABLE Parkade CASCADE CONSTRAINTS;
DROP TABLE "User" CASCADE CONSTRAINTS;
DROP TABLE Employee CASCADE CONSTRAINTS;


CREATE TABLE "User" (
  userID       CHAR(10)    PRIMARY KEY,
  Email        VARCHAR2(100) NOT NULL UNIQUE,
  Name         VARCHAR2(100) NOT NULL
);


CREATE TABLE Parkade (
  ParkadeID       CHAR(3)     PRIMARY KEY,
  Name            VARCHAR2(100) NOT NULL,
  TotalCapacity   NUMBER       NOT NULL,
  Location        VARCHAR2(200),
  OccupiedSpots   NUMBER,       
  AvailableSpots  NUMBER        
);


CREATE TABLE LevelsAtParkade (
  LevelID      NUMBER         PRIMARY KEY,
  ParkadeID    CHAR(3)        NOT NULL,
  FloorNumber  NUMBER         NOT NULL,
  TotalCapacity NUMBER        NOT NULL,
  spotsTaken   NUMBER,
  CONSTRAINT fk_level_parkade
    FOREIGN KEY (ParkadeID) REFERENCES Parkade(ParkadeID)
    ON DELETE CASCADE,
  CONSTRAINT uq_level_per_parkade UNIQUE (ParkadeID, FloorNumber)
);


CREATE TABLE ParkingSpot (
  SpotID      CHAR(4)       PRIMARY KEY,
  ParkadeID   CHAR(3)       NOT NULL,
  LevelID     NUMBER        NOT NULL,
  isTaken     CHAR(1)       DEFAULT 'N' NOT NULL,
  CONSTRAINT ck_spot_taken CHECK (isTaken IN ('Y','N')),
  CONSTRAINT fk_spot_parkade
    FOREIGN KEY (ParkadeID) REFERENCES Parkade(ParkadeID)
    ON DELETE CASCADE,
  CONSTRAINT fk_spot_level
    FOREIGN KEY (LevelID) REFERENCES LevelsAtParkade(LevelID)
    ON DELETE CASCADE,
  CONSTRAINT uq_spot_placement UNIQUE (ParkadeID, LevelID, SpotID)
);


CREATE TABLE Vehicle (
  LicencePlate   CHAR(6)      PRIMARY KEY,
  Type           VARCHAR2(20) NOT NULL
);


CREATE TABLE ParkingPassOwns (
  PassID        CHAR(10)      PRIMARY KEY,
  userID        CHAR(10)      NOT NULL,
  VehicleType   VARCHAR2(8),
  Price         NUMBER,
  Type          VARCHAR2(20),
  IssueDate     DATE,
  ExpiryDate    DATE,
  parkadeAccess CHAR(4),
  CONSTRAINT fk_pass_user
    FOREIGN KEY (userID) REFERENCES "User"(userID)
    ON DELETE CASCADE
);


CREATE TABLE VehicleRegistered (
  PassID        CHAR(10)  NOT NULL,
  LicencePlate  CHAR(6)   NOT NULL,
  Type          VARCHAR2(8),
  CONSTRAINT pk_vehicle_registered PRIMARY KEY (PassID, LicencePlate),
  CONSTRAINT fk_vr_pass
    FOREIGN KEY (PassID) REFERENCES ParkingPassOwns(PassID)
    ON DELETE CASCADE,
  CONSTRAINT fk_vr_vehicle
    FOREIGN KEY (LicencePlate) REFERENCES Vehicle(LicencePlate)
    ON DELETE CASCADE
);


CREATE TABLE ParkingTicket (
  TicketID      CHAR(10)      PRIMARY KEY,
  Amount        NUMBER        NOT NULL,
  LicencePlate  CHAR(6)       NOT NULL,
  Type          VARCHAR2(30)  NOT NULL,
  ParkadeID     CHAR(3),
  LevelID       NUMBER,
  SpotID        CHAR(4),
  IssueTime     TIMESTAMP     DEFAULT CURRENT_TIMESTAMP NOT NULL,
  CONSTRAINT fk_ticket_vehicle
    FOREIGN KEY (LicencePlate) REFERENCES Vehicle(LicencePlate)
    ON DELETE CASCADE,
  CONSTRAINT fk_ticket_parkade
    FOREIGN KEY (ParkadeID) REFERENCES Parkade(ParkadeID)
    ON DELETE SET NULL,
  CONSTRAINT fk_ticket_level
    FOREIGN KEY (LevelID) REFERENCES LevelsAtParkade(LevelID)
    ON DELETE SET NULL,
  CONSTRAINT fk_ticket_spot
    FOREIGN KEY (SpotID) REFERENCES ParkingSpot(SpotID)
    ON DELETE SET NULL
);


CREATE TABLE OccupancySnapshotRecorded (
  ParkadeID      CHAR(3)   NOT NULL,
  SnapshotID     CHAR(10)  NOT NULL,
  TimeStamp      TIMESTAMP NOT NULL,
  AvailableCount NUMBER,
  OccupiedCount  NUMBER,
  CONSTRAINT pk_snapshot PRIMARY KEY (ParkadeID, SnapshotID),
  CONSTRAINT fk_snapshot_parkade
    FOREIGN KEY (ParkadeID) REFERENCES Parkade(ParkadeID)
    ON DELETE CASCADE
);


CREATE TABLE Tracks (
  userID     CHAR(10)  NOT NULL,
  ParkadeID  CHAR(3)   NOT NULL,
  CONSTRAINT pk_tracks PRIMARY KEY (userID, ParkadeID),
  CONSTRAINT fk_tracks_user
    FOREIGN KEY (userID) REFERENCES "User"(userID)
    ON DELETE CASCADE,
  CONSTRAINT fk_tracks_parkade
    FOREIGN KEY (ParkadeID) REFERENCES Parkade(ParkadeID)
    ON DELETE CASCADE
);


CREATE TABLE ParkadeCamera (
  deviceID   CHAR(3)       PRIMARY KEY,
  Location   VARCHAR2(200),
  ParkadeID  CHAR(3)       NOT NULL,
  CONSTRAINT fk_camera_parkade
    FOREIGN KEY (ParkadeID) REFERENCES Parkade(ParkadeID)
    ON DELETE CASCADE
);


CREATE TABLE CapturedBy (
  captureTime   TIMESTAMP    NOT NULL,
  deviceID      CHAR(3)      NOT NULL,
  licencePlate  CHAR(6),
  CONSTRAINT pk_captured PRIMARY KEY (captureTime, deviceID, licencePlate),
  CONSTRAINT fk_captured_camera
    FOREIGN KEY (deviceID) REFERENCES ParkadeCamera(deviceID)
    ON DELETE CASCADE,
  CONSTRAINT fk_captured_vehicle
    FOREIGN KEY (licencePlate) REFERENCES Vehicle(LicencePlate)
    ON DELETE SET NULL
);


CREATE TABLE ParkadeSensor (
  deviceID    CHAR(3)       PRIMARY KEY,
  Location    VARCHAR2(200),
  Status      CHAR(1)       DEFAULT 'N' NOT NULL,
  lastUpdate  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP NOT NULL,
  ParkadeID   CHAR(3)       NOT NULL,
  LevelID     NUMBER        NOT NULL,
  SpotID      CHAR(4),
  CONSTRAINT ck_sensor_status CHECK (Status IN ('Y','N')),
  CONSTRAINT fk_sensor_parkade
    FOREIGN KEY (ParkadeID) REFERENCES Parkade(ParkadeID)
    ON DELETE CASCADE,
  CONSTRAINT fk_sensor_level
    FOREIGN KEY (LevelID) REFERENCES LevelsAtParkade(LevelID)
    ON DELETE CASCADE,
  CONSTRAINT fk_sensor_spot
    FOREIGN KEY (SpotID) REFERENCES ParkingSpot(SpotID)
    ON DELETE SET NULL
);


CREATE TABLE Employee (
  EmployeesID  NUMBER         PRIMARY KEY,
  EmployeeName         VARCHAR2(100)  NOT NULL,
  Email        VARCHAR2(100)  NOT NULL UNIQUE,
  PhoneNumber  VARCHAR2(20),
  ParkadeID    CHAR(3),
  CONSTRAINT fk_employee_parkade
    FOREIGN KEY (ParkadeID) REFERENCES Parkade(ParkadeID)
    ON DELETE SET NULL
);


CREATE INDEX idx_ticket_plate ON ParkingTicket(LicencePlate);
CREATE INDEX idx_ticket_parkade ON ParkingTicket(ParkadeID);
CREATE INDEX idx_sensor_parkade_level ON ParkadeSensor(ParkadeID, LevelID);
CREATE INDEX idx_spot_parkade_level ON ParkingSpot(ParkadeID, LevelID);
