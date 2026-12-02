-- ===================================================================
-- HOSTEL MANAGEMENT SYSTEM - MYSQL DATABASE SCHEMA
-- Strict 6-Column Schema Specification
-- ===================================================================

CREATE DATABASE IF NOT EXISTS hostel_management
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE hostel_management;

CREATE TABLE IF NOT EXISTS HostelStudents (
    StudentID INT PRIMARY KEY AUTO_INCREMENT,
    StudentName VARCHAR(100) NOT NULL,
    RoomNumber VARCHAR(10) NOT NULL,
    AdmissionDate DATE NOT NULL,
    FeesPaid DECIMAL(10, 2) NOT NULL,
    PendingFees DECIMAL(10, 2) NOT NULL
);
