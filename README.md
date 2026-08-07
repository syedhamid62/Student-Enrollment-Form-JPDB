# Student Enrollment Form — JsonPowerDB Micro Project

[![JsonPowerDB](https://img.shields.io/badge/Database-JsonPowerDB-blue)](https://login2explore.com/jpdb/)
[![License](https://img.shields.io/badge/License-Educational-green)](https://login2explore.com)
[![Status](https://img.shields.io/badge/Status-Complete-brightgreen)]()

---

## Project Title
**Student Enrollment Form** using JsonPowerDB (JPDB)

---

## Description

A fully functional **Student Enrollment** web application built as part of the **Login2Xplore "Introduction to JsonPowerDB V2.0"** micro project.

The application allows users to enroll new students and update existing records in real time using **JsonPowerDB** as the backend NoSQL database — with zero server-side code. The entire application runs directly in the browser using HTML, CSS, JavaScript, jQuery, and the `jpdb-commons.js` library.

---

## Features

- 🔑 **Roll No as Primary Key** — Enter Roll No to look up or create a student record
- ➕ **Insert Mode** — Automatically activated when Roll No doesn't exist in DB
- ✏️ **Update Mode** — Form auto-populated when Roll No already exists
- ✅ **Field Validation** — All 6 fields are mandatory; shows alert on empty fields
- 🔄 **Reset Button** — Clears form and returns to initial state at any point
- 🎯 **Auto Focus** — Cursor automatically moves to the next relevant field
- 📱 **Responsive Design** — Fully responsive on desktop and mobile
- ⚡ **Real-time JPDB** — No page reload; instant AJAX-based DB communication

---

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and form markup |
| CSS3 | Styling, card layout, responsive design |
| JavaScript (ES6) | Application logic and DOM manipulation |
| jQuery 3.6 | AJAX calls and DOM utilities |
| JsonPowerDB | Cloud NoSQL backend database |
| jpdb-commons.js | JPDB helper library by Login2Xplore |

---

## Benefits of JsonPowerDB

| Feature | Benefit |
|---|---|
| **Schema-free** | No need to predefine table structure — flexible data storage |
| **REST API** | Works directly from the browser via AJAX — no backend needed |
| **High Performance** | In-memory + disk-based hybrid storage engine |
| **Multi-mode DB** | Supports Document DB, Key-Value, RDBMS, GeoSpatial & more |
| **Minimal Code** | Full CRUD in just a few lines using jpdb-commons.js |
| **Token-based Auth** | Secure API access without any server infrastructure |
| **Free for Students** | Available free of charge for academic projects |
| **Real-time Ready** | Low-latency responses ideal for interactive web apps |

---

## Database Details

| Property | Value |
|---|---|
| **Database** | `SCHOOL-DB` |
| **Table / Relation** | `STUDENT-TABLE` |
| **Primary Key** | `Roll-No` |

### Form Fields / Schema

| Field Name (DB) | Form Label | Input Type | Mandatory |
|---|---|---|---|
| `Roll-No` | Roll No | Text | ✅ Yes (PK) |
| `Full-Name` | Full Name | Text | ✅ Yes |
| `Class` | Class | Text | ✅ Yes |
| `Birth-Date` | Birth Date | Date | ✅ Yes |
| `Address` | Address | Text | ✅ Yes |
| `Enrollment-Date` | Enrollment Date | Date | ✅ Yes |

---

## Project Structure

```
StudentEnrollmentJPDB/
│── index.html      ← Main HTML form (responsive card layout)
│── style.css       ← Modern blue theme, fully responsive
│── script.js       ← JPDB logic: GET, PUT, UPDATE, Validate, Reset
│── .gitignore      ← Ignores NetBeans, OS, and editor files
│── README.md       ← This documentation file
```

---

## How It Works

```
User enters Roll No
       │
       ▼
   Query JPDB (GET)
       │
  ┌────┴────┐
  │         │
Found    Not Found
  │         │
  ▼         ▼
Populate  Enable all
 fields    fields
  │         │
Update    Save
 Mode      Mode
  │         │
  ▼         ▼
createUPDATERecordRequest   createPUTRequest
       │
       ▼
  Reset Form
```

---

## Setup & Usage

1. **Clone the repository:**
   ```bash
   git clone https://github.com/syedhamid62/Student-Enrollment-Form-JPDB.git
   ```

2. **Open `index.html`** in any modern browser (Chrome, Firefox, Edge).

3. **Configure your JPDB token** — open `script.js` and replace:
   ```js
   const JPDB_TOKEN = "your_token_here";
   ```
   Get your token from: [https://login2explore.com/jpdb/](https://login2explore.com/jpdb/)

4. **NetBeans users:** Open the folder as an HTML5/JavaScript project and run `index.html` directly.

> ⚠️ The app connects to `http://api.login2explore.com:5577`. Make sure your browser allows mixed HTTP content if your page is served over HTTPS.

---

## Screenshots

> *Screenshots will be added here.*

| Initial Load | Insert Mode | Update Mode |
|---|---|---|
| *(Roll No focused, all fields disabled)* | *(All fields enabled, Save active)* | *(Record populated, Update active)* |

---

## Release History

| Version | Date | Description |
|---|---|---|
| **v1.0.0** | 2024 | Initial release — full CRUD with JsonPowerDB, responsive UI |

---

## Future Scope

- 🔍 Search and list all enrolled students
- 📊 Class-wise analytics and reporting dashboard
- 📄 Export student data to CSV or PDF
- 🔐 Admin login with role-based access control
- 📱 Progressive Web App (PWA) support
- 🌐 Migration to HTTPS-compatible JPDB endpoint
- 📧 Enrollment confirmation email notification

---

## Author

**Syed Hamid**
- GitHub: [@syedhamid62](https://github.com/syedhamid62)
- Email: syedhamid786op2@gmail.com
- Project: Login2Xplore JsonPowerDB Micro Project

---

## License

This project is developed for educational purposes as part of the **Login2Xplore JsonPowerDB V2.0** micro project curriculum.
