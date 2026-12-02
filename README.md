# Hostel Management System — Complete Java Spring Boot Full-Stack Project

A complete, four-layer **Hostel Management System** built with **Java 17**, **Spring Boot 3.3**, **Spring Data JPA (Hibernate)**, **MySQL 8.0**, **Bootstrap 5**, and **Vanilla JavaScript (Fetch API)**.

---

## 1. Software Requirements

Before starting, make sure you have installed:
1. **Java Development Kit (JDK) 17** or higher
2. **Eclipse Spring Tool Suite (STS) 4** (or Eclipse IDE for Enterprise Java Developers)
3. **MySQL Server 8.0** and **MySQL Workbench**
4. **Apache Maven** (built into Eclipse STS automatically)
5. **Postman** (optional, for REST API testing)

---

## 2. Java Installation Requirement

1. Verify Java 17 is installed by opening Command Prompt / Terminal and running:
   ```bash
   java -version
   ```
2. Ensure the output displays `java version "17.x.x"` or newer.
3. Make sure `JAVA_HOME` is configured in your system environment variables.

---

## 3. MySQL Installation and Configuration

1. Install **MySQL Community Server 8.0** and **MySQL Workbench**.
2. Start the MySQL Server service (`MySQL80` on Windows Services or `brew services start mysql` on macOS).
3. Note down your MySQL **username** (usually `root`) and **password**.

---

## 4. Database Creation

1. Open **MySQL Workbench** and connect to your local MySQL instance (`localhost:3306`).
2. Open the file `src/main/resources/database.sql` from this project and execute it:
   ```sql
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
   ```
3. *(Optional)* If you want 10 realistic sample student records for testing, run `src/main/resources/sample-data.sql` in MySQL Workbench.

---

## 5. How to Import the ZIP into Eclipse STS

1. Extract `HostelManagementSystem.zip` to a folder on your computer (e.g., `C:\Projects\HostelManagementSystem`).
2. Open **Eclipse Spring Tool Suite (STS)**.
3. Go to **File** $\rightarrow$ **Import...**
4. Expand **Maven** $\rightarrow$ Select **Existing Maven Projects** $\rightarrow$ Click **Next**.
5. Click **Browse...** and select the extracted `HostelManagementSystem` folder (containing `pom.xml`).
6. Ensure `pom.xml` is checked and click **Finish**.
7. Wait 1–2 minutes while Maven downloads Spring Boot and MySQL dependencies.

---

## 6. How to Update `application.properties`

Open `src/main/resources/application.properties` inside Eclipse STS:

```properties
spring.datasource.url=${DB_URL:jdbc:mysql://localhost:3306/hostel_management?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC}
spring.datasource.username=${DB_USERNAME:YOUR_MYSQL_USERNAME}
spring.datasource.password=${DB_PASSWORD:YOUR_MYSQL_PASSWORD}
```

---

## 7. How to Update MySQL Username and Password

You have two options:
- **Option A (Direct Edit):** Replace `YOUR_MYSQL_USERNAME` with your MySQL username (e.g., `root`) and `YOUR_MYSQL_PASSWORD` with your actual MySQL password inside `application.properties`.
- **Option B (Environment Variables — Recommended):** Set `DB_USERNAME` and `DB_PASSWORD` in your OS or Eclipse Run Configuration environment variables without modifying `application.properties`.

---

## 8. How to Run the Spring Boot Application

1. In Eclipse STS **Package Explorer**, navigate to:
   `src/main/java/com/hostelmanagement/HostelManagementApplication.java`
2. Right-click `HostelManagementApplication.java` $\rightarrow$ **Run As** $\rightarrow$ **Spring Boot App**.
3. Check the Console tab for:
   ```text
   Started HostelManagementApplication in X.XXX seconds
   ```
   The server runs on port **8080**.

---

## 9. How to Open the Frontend in a Browser

1. Open Google Chrome, Microsoft Edge, or Firefox.
2. Navigate to:
   ```text
   http://localhost:8080/
   ```
3. You will see the **HostelHub Dashboard** with live statistics, Student Management, Add Student, Room Management, Fee Management, and Reports.

---

## 10. How to Test APIs Using Postman

Base URL: `http://localhost:8080/api/v1/hostel-students`

### 1. Add Student (`POST /api/v1/hostel-students`)
- **Headers:** `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "studentName": "Aarav Sharma",
    "roomNumber": "101",
    "admissionDate": "2026-01-15",
    "feesPaid": 45000.00,
    "pendingFees": 15000.00
  }
  ```
- **Expected Response (`201 Created`):**
  ```json
  {
    "studentId": 1,
    "studentName": "Aarav Sharma",
    "roomNumber": "101",
    "admissionDate": "2026-01-15",
    "feesPaid": 45000.00,
    "pendingFees": 15000.00
  }
  ```

### 2. Get All Students (`GET /api/v1/hostel-students`)
- **Expected Response (`200 OK`):** JSON array of all student objects.

### 3. Get Student by ID (`GET /api/v1/hostel-students/1`)
- **Expected Response (`200 OK`):** Single student JSON object (or `404 Not Found` if ID does not exist).

### 4. Update Student (`PUT /api/v1/hostel-students/1`)
- **Headers:** `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "studentName": "Aarav Sharma",
    "roomNumber": "102",
    "admissionDate": "2026-01-15",
    "feesPaid": 60000.00,
    "pendingFees": 0.00
  }
  ```
- **Expected Response (`200 OK`):** Updated student JSON object.

### 5. Delete Student (`DELETE /api/v1/hostel-students/1`)
- **Expected Response (`204 No Content`):** Empty body.

### 6. Pending Fees Report (`GET /api/v1/hostel-students/reports/pending-fees`)
- **Expected Response (`200 OK`):** JSON array of students where `pendingFees > 0`.

### 7. Room Report (`GET /api/v1/hostel-students/reports/room?roomNo=101`)
- **Expected Response (`200 OK`):** JSON array of students in room `101`.

### 8. Admission Date Report (`GET /api/v1/hostel-students/reports/admissions?start=2026-01-01&end=2026-12-31`)
- **Expected Response (`200 OK`):** JSON array of students admitted within the date range.

---

## 11. How to Verify Data in MySQL Workbench

Run the following query in MySQL Workbench after adding or updating students in the web UI:
```sql
USE hostel_management;
SELECT * FROM HostelStudents;
```

---

## 12. Common Errors and Their Solutions

| Error | Cause | Solution |
| :--- | :--- | :--- |
| `Access denied for user 'YOUR_MYSQL_USERNAME'@'localhost'` | Placeholder credentials were not replaced | Update `spring.datasource.username` and `spring.datasource.password` in `application.properties`. |
| `Communications link failure` | MySQL 8.0 service is stopped or running on a different port | Start MySQL80 service and verify port `3306`. |
| `Port 8080 was already in use` | Another application is using port 8080 | Stop the other app or change `server.port=8081` in `application.properties`. |
| `400 Bad Request` on POST/PUT | Negative fees, empty fields, or wrong date format | Ensure `admissionDate` uses `YYYY-MM-DD` and fees have at most 2 decimals. |
