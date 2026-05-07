-- Gym Management System - Database Schema
-- ERD:
-- Member(MemberID PK, Name, Email, Phone, JoinDate, TrainerID FK, SubID FK)
-- Trainer(TrainerID PK, Name, Email, Phone, Specialization)
-- Subscription(SubID PK, Type, Price, DurationDays)
-- Payment(PaymentID PK, Amount, PaymentDate, MemberID FK, SubID FK)
--
-- Relationships:
-- Member N --- 1 Trainer (assigned trainer)
-- Member N --- 1 Subscription (active plan)
-- Payment N --- 1 Member (payer)
-- Payment N --- 1 Subscription (for which plan)

CREATE DATABASE IF NOT EXISTS gym_management;
USE gym_management;

-- Trainer table
CREATE TABLE Trainer (
  TrainerID INT AUTO_INCREMENT PRIMARY KEY,
  Name VARCHAR(100) NOT NULL,
  Email VARCHAR(100) UNIQUE NOT NULL,
  Phone VARCHAR(20),
  Specialization VARCHAR(100)
);

-- Subscription table
CREATE TABLE Subscription (
  SubID INT AUTO_INCREMENT PRIMARY KEY,
  Type VARCHAR(50) NOT NULL,
  Price DECIMAL(10,2) NOT NULL,
  DurationDays INT NOT NULL
);

-- Member table
CREATE TABLE Member (
  MemberID INT AUTO_INCREMENT PRIMARY KEY,
  Name VARCHAR(100) NOT NULL,
  Email VARCHAR(100) UNIQUE NOT NULL,
  Phone VARCHAR(20),
  JoinDate DATE DEFAULT (CURRENT_DATE),
  TrainerID INT,
  SubID INT,
  FOREIGN KEY (TrainerID) REFERENCES Trainer(TrainerID) ON DELETE SET NULL,
  FOREIGN KEY (SubID) REFERENCES Subscription(SubID) ON DELETE SET NULL
);

-- Payment table
CREATE TABLE Payment (
  PaymentID INT AUTO_INCREMENT PRIMARY KEY,
  Amount DECIMAL(10,2) NOT NULL,
  PaymentDate DATE DEFAULT (CURRENT_DATE),
  MemberID INT NOT NULL,
  SubID INT,
  FOREIGN KEY (MemberID) REFERENCES Member(MemberID) ON DELETE CASCADE,
  FOREIGN KEY (SubID) REFERENCES Subscription(SubID) ON DELETE SET NULL
);

-- Users table for authentication
CREATE TABLE Users (
  UserID INT AUTO_INCREMENT PRIMARY KEY,
  Username VARCHAR(50) UNIQUE NOT NULL,
  Password VARCHAR(255) NOT NULL,
  Role ENUM('admin', 'staff') DEFAULT 'staff',
  CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert initial data
INSERT INTO Trainer (Name, Email, Phone, Specialization) VALUES
('John Smith', 'john.smith@gym.com', '123-456-7890', 'Weight Training'),
('Sarah Johnson', 'sarah.johnson@gym.com', '123-456-7891', 'Yoga & Pilates'),
('Mike Brown', 'mike.brown@gym.com', '123-456-7892', 'Cardio & HIIT'),
('Emma Wilson', 'emma.wilson@gym.com', '123-456-7893', 'CrossFit');

INSERT INTO Subscription (Type, Price, DurationDays) VALUES
('Basic Monthly', 29.99, 30),
('Premium Monthly', 49.99, 30),
('Basic Yearly', 299.99, 365),
('Premium Yearly', 499.99, 365),
('Student Plan', 19.99, 30);

INSERT INTO Member (Name, Email, Phone, TrainerID, SubID) VALUES
('Alice Davis', 'alice.davis@email.com', '555-0101', 1, 1),
('Bob Martin', 'bob.martin@email.com', '555-0102', 2, 2),
('Carol White', 'carol.white@email.com', '555-0103', 3, 3),
('David Lee', 'david.lee@email.com', '555-0104', 1, 4),
('Eve Taylor', 'eve.taylor@email.com', '555-0105', 4, 5);

INSERT INTO Payment (Amount, PaymentDate, MemberID, SubID) VALUES
(29.99, '2026-01-01', 1, 1),
(49.99, '2026-01-01', 2, 2),
(299.99, '2026-01-01', 3, 3),
(499.99, '2026-01-01', 4, 4),
(19.99, '2026-01-05', 5, 5);

-- Default admin user (password: admin123)
INSERT INTO Users (Username, Password, Role) VALUES
('admin', '$2b$10$8K1p/a0dL1LXMIgoEDFrwOfMQkfA7fG7cH0F1xP5KsF0xP5KsF0xP', 'admin');
