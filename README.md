# AscendED
### Enterprise Career Intelligence & Mentorship Ecosystem

**AscendED** is a full-stack, SaaS-oriented educational career-development platform designed to centralize student career management, faculty mentorship, and institutional placement activities.

The platform connects students, faculty mentors, and the Career Development Cell (CDC) through a unified system, helping institutions manage career-development activities more efficiently.

> Project Status: Ongoing Development

---

## 1. Problem Statement

Career-development activities in educational institutions are often managed through disconnected spreadsheets, emails, forms, and messaging platforms.

This can lead to:
- Fragmented student information.
- Manual mentor allocation.
- Difficulty tracking internship and placement opportunities.
- Inefficient resume review processes.
- Delayed communication between students, mentors, and administrators.

AscendED aims to bring these activities together through a centralized digital platform.

## 2. Project Objectives

- Centralize institutional career-development activities.
- Establish structured student-mentor collaboration.
- Simplify internship and placement opportunity management.
- Provide eligibility-based opportunity filtering.
- Facilitate resume reviews and mentor feedback.
- Improve communication through notifications and announcements.
- Provide the CDC with institutional insights and analytics.

## 3. Key Features

### Student Module
- Student registration and login.
- Personal and academic profile management.
- Assigned mentor information.
- Career readiness dashboard.
- Internship and placement opportunity exploration.
- Eligibility-based opportunity filtering.
- Opportunity applications and saved opportunities.
- Resume review and feedback tracking.
- Notifications and announcements.
- Student-mentor messaging.

### Faculty Mentor Module
- Mentor dashboard.
- Assigned student management.
- Student resume reviews.
- Meeting and availability management.
- Student communication.
- Mentor profile management.

### Career Development Cell (CDC)
- Centralized student and mentor management.
- Mentor allocation.
- Opportunity creation and management.
- Eligibility criteria management.
- Student and mentor analytics.
- Institutional announcements and notifications.
- Reports and administrative insights.

## 4. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Java, Spring Boot |
| Web Framework | Spring MVC, REST APIs |
| ORM | Hibernate |
| Persistence | Spring Data JPA |
| Database | MySQL |
| Build Tool | Maven |
| API Testing | Postman |
| Development Environment | Visual Studio Code |
| Version Control | Git and GitHub |

## 5. System Architecture

AscendED follows a Three-Tier Architecture.

### Presentation Layer
- HTML, CSS and JavaScript.
- User interfaces and dashboards.
- Form handling and dynamic rendering.
- Fetch API for backend communication.

### Business Logic Layer
- Java and Spring Boot.
- REST controllers and service classes.
- Business rules and eligibility filtering.
- Application and mentor management.

### Data Access Layer
- Spring Data JPA.
- Hibernate ORM.
- MySQL database.
- Entity and repository management.

### Application Flow

User Interface
      ↓
JavaScript / Fetch API
      ↓
Spring Boot REST Controller
      ↓
Service Layer
      ↓
Repository Layer
      ↓
MySQL Database

## 6. Database Modules

The database supports different institutional activities through entities such as:

- Student
- Mentor
- Opportunity
- Application
- Saved Opportunity
- Resume Review
- Meeting
- Notification
- Announcement
- Message
- Placement

Primary keys and foreign keys help maintain relationships and data integrity.

## 7. Project Structure

The project is organised into frontend and backend components.

```text
AscendED/
│
├── frontend/
│   ├── student/
│   ├── mentor/
│   ├── cdc/
│   ├── css/
│   ├── js/
│   └── images/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   ├── pom.xml
│   └── mvnw
│
├── database/
├── screenshots/
├── README.md
└── .gitignore
```

*Note: Folder names may vary according to the actual project structure.*

## 8. Installation and Setup

### Prerequisites

Make sure you have installed:

- Java JDK 21
- MySQL 8.0 or later
- Maven (or use the included Maven Wrapper)
- Visual Studio Code
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/KJ-29/AscendED.git
cd AscendED
```

### Step 2: Configure MySQL

1. Start your MySQL server.
2. Create the project database.
3. Configure your local database credentials in the Spring Boot application configuration.
4. Ensure the database connection settings match your local MySQL setup.

### Step 3: Run the Backend

Open the backend directory:

```bash
cd backend
```

Run Spring Boot:

**Windows PowerShell:**

```powershell
.\mvnw.cmd spring-boot:run
```

The backend runs on:

`http://localhost:8080`

### Step 4: Run the Frontend

Open the frontend folder in Visual Studio Code and launch the relevant HTML pages using a local development server.

Ensure the frontend API URLs point to the running backend.

## 9. Screenshots

Screenshots of the following modules can be added here:

- Landing Page
- Student Dashboard
- Student Profile
- Opportunities Page
- Mentor Dashboard
- Resume Review Module
- CDC Dashboard
- Opportunity Management
- Institutional Analytics

## 10. Future Enhancements

- Spring Security and JWT-based authentication.
- Secure password hashing using BCrypt.
- Automated career-readiness assessment.
- AI-based resume analysis and skill-gap identification.
- Advanced career and mentorship recommendations.
- Real-time messaging.
- Email, SMS and push notifications.
- Cloud deployment and improved scalability.
- Advanced institutional analytics.

## 11. Project Status

AscendED is currently under development.

The core application modules and major frontend-backend integrations have been implemented. Further improvements are planned in security, automation, testing, and deployment.

## 12. Author

**Khushi Jain**

B.Tech – Computer Science and Engineering

Maharaja Agrasen Institute of Technology

GitHub: https://github.com/KJ-29

---

*Developed as an academic full-stack software development project.*
