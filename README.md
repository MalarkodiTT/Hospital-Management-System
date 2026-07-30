# 🏥 HealthCare+ | Smart Hospital & Telemedicine System

A Next-Generation Web-Based Hospital Management Platform featuring Real-Time Patient Queue Tracking, Cashless Insurance Processing, Dynamic Resource Allocation, and Automated Doctor Approvals.

---
Live Link: https://hospital-management-system-n5sp.onrender.com/
_______________________________________________________________________
## 🛠 Tech Stack

### Frontend Framework & UI Design
* **Core Technology:** HTML5, CSS3, JavaScript (ES6+)
* **Styling Framework:** Glassmorphism UI Layout with Dynamic Variables
* **Icons & Typography:** FontAwesome 6.5, Google Fonts (*Plus Jakarta Sans*)

### Backend & API Architecture
* **Runtime Environment:** Node.js
* **Server Framework:** Express.js (RESTful API Design)
* **Authentication & Security:** JSON Web Tokens (JWT), Bcrypt.js (Password Hashing)

### Database & Cloud Storage
* **Database Management:** MongoDB Atlas (Cloud NoSQL)
* **Object Data Modeling (ODM):** Mongoose

### Deployment & DevOps
* **Cloud Platform:** Render Web Services
* **Version Control:** Git & GitHub

---

## 🏗 Architecture & Data Flow

```text
+-------------------------------------------------------------------------+
|                              FRONTEND SYSTEM                            |
|                     (Single Page Glassmorphism Interface)               |
+-------------------------------------------------------------------------+
       |                                |                               |
       v                                v                               v
[ Patient Portal ]             [ Doctor Portal ]               [ Admin Portal ]
 - Appointment Booking          - Live Queue Calling            - Analytics Dashboard
 - Insurance Claims             - Digital Prescriptions         - Resource Allocation
 - Feedback Ratings             - Pharmacy Stock Check          - Doctor Approvals
       |                                |                               |
       +-----------------------+--------+-------------------------------+
                               |
                               v
+-------------------------------------------------------------------------+
|                            EXPRESS BACKEND SERVER                       |
|                          (REST API Routes & Auth Middleware)            |
+-------------------------------------------------------------------------+
                               |
                               v
+-------------------------------------------------------------------------+
|                            MONGODB ATLAS DATABASE                       |
|        (Users, Appointments, Resources, Insurance, Feedback)            |
+-------------------------------------------------------------------------+

healthcare-app/
├── config/
│   └── db.js                 # MongoDB Atlas Connection Setup
├── models/
│   ├── User.js               # User Auth & Approval Schema
│   ├── Appointment.js        # Appointment & Live Queue Schema
│   ├── HospitalResource.js   # Beds, Blood Bank & Pharmacy Schema
│   ├── Prescription.js       # Doctor Prescriptions Schema
│   ├── Insurance.js          # Cashless Claim Request Schema
│   └── Feedback.js           # Patient Rating & Feedback Schema
├── public/
│   └── index.html            # Unified Single-Page Application (SPA)
├── .gitignore                # Node modules and sensitive keys exclusion
├── package.json              # Project Dependencies & Start Scripts
├── package-lock.json         # Locked Dependency Versions
└── server.js                 # Express Application & REST Endpoints

⚙️ Setup, Installation & Environment Variables
Prerequisites
Node.js: v16.x or higher

MongoDB Atlas Account: Connection URL string

Git: Installed on your system

1. Clone the Repository
Bash
git clone [https://github.com/YOUR_USERNAME/healthcare-app.git](https://github.com/YOUR_USERNAME/healthcare-app.git)
cd healthcare-app
2. Install Project Dependencies
Bash
npm install
3. Configure Environment Variables
Create a file named .env in the root directory and add:

Code snippet
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key_12345
Note: Never commit the .env file to GitHub. Ensure .env is inside .gitignore.

4. Run Server
Bash
node server.js
Open browser: http://localhost:5000
