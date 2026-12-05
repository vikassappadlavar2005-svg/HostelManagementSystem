# 🏨  – Hostel Management System

<p align="center">
  <b>A Web-Based Hostel Management System</b>
</p>

<p align="center">
  A simple and efficient application for managing hostel student records, room details, admission information, and fee details.
</p>

<p align="center">
  <a href="https://hostelmanagementsystem-production-6d725885.up.railway.app/">
    🌐 Live Project
  </a>
</p>

---

## 📌 Project Overview

Hostel Management System is a web-based Hostel Management System developed to simplify and organize hostel-related activities.

The application provides a user-friendly interface for managing student information, room allocation details, admission dates, and hostel fee records.

The project follows a frontend and backend architecture. The frontend provides the user interface, while the backend handles application logic, data processing, and communication with the database.

The system is designed to reduce manual record management and make hostel information easier to maintain.

---

## 🎯 Objectives

- To develop a web-based hostel management application.
- To maintain student information digitally.
- To manage room numbers and admission details.
- To record fees paid by students.
- To track pending hostel fees.
- To provide an organized and easy-to-use interface.
- To deploy the application online for public access.

---

## ✨ Features

### 👨‍🎓 Student Management
- Add new student records.
- View student information.
- Update existing student details.
- Delete student records.

### 🏠 Room Management
- Store room numbers.
- Maintain room information associated with students.

### 💰 Fee Management
- Record fees paid by students.
- Store pending fee amounts.
- View fee-related student information.

### 📅 Admission Management
- Store student admission dates.
- Maintain admission information in the database.

### 🌐 Web Application
- Browser-based user interface.
- Backend integration with a relational database.
- Public deployment through Railway.

---

## 🖥️ Frontend

The frontend is responsible for displaying the application interface and allowing users to interact with the system.

### Technologies Used

- HTML5
- CSS3
- JavaScript

### Frontend Responsibilities

- Display the HostelHub interface.
- Provide forms for student information.
- Display student records.
- Allow users to perform student management operations.
- Communicate with the backend API.
- Present information in a clear and organized format.

---

## ⚙️ Backend

The backend is developed using Java and Spring Boot.

### Technologies Used

- Java 17
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate
- Maven

### Backend Responsibilities

- Handle HTTP requests from the frontend.
- Process student-related operations.
- Validate and manage application data.
- Perform database operations.
- Provide REST API functionality.
- Connect the application with the database.

### Backend Architecture

The application follows a layered architecture:

**Controller Layer**
- Handles incoming HTTP requests.
- Exposes application endpoints.
- Returns responses to the frontend.

**Service Layer**
- Contains application business logic.
- Handles student management operations.

**Repository Layer**
- Communicates with the database.
- Performs data access operations using Spring Data JPA.

**Entity Layer**
- Represents the student data stored in the database.

---

## 🗄️ Database

The application uses a MySQL-compatible relational database.

The database is hosted using **TiDB Cloud**, which provides MySQL compatibility.

### Database Name

`hostel_management`

### Table Name

`HostelStudents`

### Database Structure

| Column Name | Data Type | Description |
|---|---|---|
| StudentID | INT | Unique student ID |
| StudentName | VARCHAR(100) | Student name |
| RoomNumber | VARCHAR(10) | Hostel room number |
| AdmissionDate | DATE | Student admission date |
| FeesPaid | DECIMAL(10,2) | Fees paid |
| PendingFees | DECIMAL(10,2) | Pending fees |

### Database Operations

The backend supports database operations such as:

- Insert student records.
- Retrieve student records.
- Update student information.
- Delete student records.

---

## 🔄 Application Workflow

1. The user opens the HostelHub web application.
2. The frontend displays the application interface.
3. The user performs a student management operation.
4. The frontend sends a request to the Spring Boot backend.
5. The backend processes the request.
6. The repository communicates with the database.
7. The database stores or retrieves the information.
8. The backend returns the response.
9. The frontend displays the updated information.

---

## 🏗️ System Architecture

```text
             User
              |
              v
       Web Browser
              |
              v
       HostelHub Frontend
        HTML / CSS / JS
              |
          HTTP / API
              |
              v
      Spring Boot Backend
           Java 17
              |
              v
        Service Layer
              |
              v
       Repository Layer
        Spring Data JPA
              |
              v
       TiDB Cloud Database
       MySQL Compatible
```

---


## 📸 Project Screenshots

<p align="center">
  <img src="https://raw.githubusercontent.com/vikassappadlavar2005-svg/HostelManagementSystem/main/image1.png" width="800">
  <br><b>1. Dashboard</b>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/vikassappadlavar2005-svg/HostelManagementSystem/main/image2.png" width="800">
  <br><b>2. Student Management</b>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/vikassappadlavar2005-svg/HostelManagementSystem/main/image3.png" width="800">
  <br><b>3. Add Student</b>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/vikassappadlavar2005-svg/HostelManagementSystem/main/image4.png" width="800">
  <br><b>4. Room Management</b>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/vikassappadlavar2005-svg/HostelManagementSystem/main/image5.png" width="800">
  <br><b>5. Fee Management</b>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/vikassappadlavar2005-svg/HostelManagementSystem/main/image6.png" width="800">
  <br><b>6. Project Interface</b>
</p>


## 🌐 Live Deployment

The application is deployed using Railway.

**Live Website:**

https://hostelmanagementsystem-production-6d725885.up.railway.app/

### Deployment Technologies

- Railway – Application hosting
- Docker – Application containerization
- GitHub – Source code management
- TiDB Cloud – Database hosting

---

## 🛠️ Tools and Technologies

| Category | Technology |
|---|---|
| Programming Language | Java 17 |
| Backend Framework | Spring Boot |
| Frontend | HTML, CSS, JavaScript |
| Database | MySQL-compatible TiDB |
| ORM | Hibernate |
| Data Access | Spring Data JPA |
| Build Tool | Maven |
| Containerization | Docker |
| Hosting | Railway |
| Version Control | Git |
| Code Repository | GitHub |

---

## 🚀 Run the Project Locally

### Prerequisites

Install the following:

- Java 17
- Maven
- MySQL Server or a compatible MySQL database
- Spring Tool Suite (STS) or Eclipse
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/vikassappadlavar2005-svg/HostelManagementSystem.git
```

### Step 2: Open the Project

Import the project into Spring Tool Suite or Eclipse as a Maven project.

### Step 3: Configure the Database

Create a database named:

```sql
CREATE DATABASE hostel_management;
```

Configure the database connection in `application.properties`.

### Step 4: Run the Application

Run the Spring Boot main application class:

`HostelManagementApplication`

The application will start on the configured server port.

---

## 📁 Project Structure

```text
HostelManagementSystem/
│
├── Dockerfile
├── pom.xml
├── README.md
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/
│       │       └── hostel/
│       │           ├── controller/
│       │           ├── service/
│       │           ├── repository/
│       │           ├── entity/
│       │           └── HostelManagementApplication.java
│       │
│       └── resources/
│           ├── application.properties
│           └── static/
│               ├── index.html
│               ├── style.css
│               └── script.js
│
└── screenshots/
    ├── login.png
    ├── dashboard.png
    ├── student-list.png
    ├── add-student.png
    └── update-student.png
```

---

## 🔐 Configuration and Security

- Database credentials are configured using environment variables during deployment.
- Sensitive database passwords are not stored in the public repository.
- The application uses a cloud-hosted database for deployed operation.

---

## 📚 Learning Outcomes

Through this project, I gained practical experience in:

- Developing a Java Spring Boot application.
- Building REST APIs.
- Working with relational databases.
- Using Spring Data JPA and Hibernate.
- Connecting frontend and backend components.
- Using Git and GitHub for version control.
- Containerizing applications using Docker.
- Deploying a web application using Railway.
- Configuring a cloud database using TiDB Cloud.

---

## 👨‍💻 Developer

**Vikas N S**

Computer Science and Engineering

Alvas Institute of Engineering and Technology

---

## ⭐ Acknowledgement

This project was developed as part of my learning and practical experience in software development, backend programming, database management, and web application deployment.

Thank you for visiting my project!

If you find this project useful, feel free to explore the repository.

