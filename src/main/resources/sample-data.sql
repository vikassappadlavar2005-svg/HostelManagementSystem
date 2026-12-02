-- ===================================================================
-- OPTIONAL SAMPLE DATA FOR HOSTEL MANAGEMENT SYSTEM
-- Run manually in MySQL Workbench or enable via application.properties
-- ===================================================================

USE hostel_management;

INSERT INTO HostelStudents (StudentName, RoomNumber, AdmissionDate, FeesPaid, PendingFees) VALUES
('Aarav Sharma', '101', '2026-01-12', 45000.00, 15000.00),
('Diya Nair', '101', '2026-01-15', 60000.00, 0.00),
('Rohan Kulkarni', '102', '2026-02-03', 30000.00, 30000.00),
('Ananya Verma', '102', '2026-02-10', 60000.00, 0.00),
('Karthik Shetty', '201', '2026-03-01', 40000.00, 20000.00),
('Meera Krishnan', '201', '2026-03-05', 55000.00, 5000.00),
('Siddharth Joshi', '202', '2026-04-18', 60000.00, 0.00),
('Priya Menon', 'A-301', '2026-05-22', 25000.00, 35000.00),
('Vikramaditya Rao', 'A-301', '2026-06-14', 60000.00, 0.00),
('Neha Deshmukh', 'B-104', '2026-07-09', 48000.00, 12000.00);
