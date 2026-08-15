# Task Manager Application (MERN Stack)

A production-ready **Task Manager Web Application** built using the MERN stack with role-based access, AI-powered task creation, and advanced reporting features.

**Live Demo:** https://task-manager-application-seven-ashen.vercel.app/  
**GitHub Repo:** https://github.com/munnadotin/Task-Manager-Application  

https://github.com/user-attachments/assets/e6aebbf4-d6a6-4397-bbb8-e2405d29db52

---

## 📌 Features

### 🔐 Authentication & Security
- User Signup with profile (image, role, name, email, password)
- Email Verification (OTP/Code)
- JWT Authentication with **Access Token + Refresh Token**
- Role-Based Access Control (Admin / User)

---

### 👨‍💼 Admin Features
- 📊 Dashboard with analytics & visual graphs
- 🤖 AI-powered task creation (OpenAI via Groq)
- 📝 Task Management:
  - Create / Update / Delete Tasks
  - Status: Pending, Completed, In-Progress
- 📥 Export Reports:
  - Excel export with task data
  - User performance analytics
- 👥 User Management:
  - View all users
  - Delete users
  - Analyze user performance

---

### 👤 User Features
- 📊 Personalized Dashboard (assigned tasks only)
- 📌 Track task progress (Completed / Pending / In-Progress)
- ✅ Update tasks using checklist system

---

### 📊 Reporting System
- Excel export using **ExcelJS**
- Multi-user reporting (admin)
- Task analytics (total, completed, pending, in-progress)

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Redux Toolkit / RTK Query
- Tailwind CSS

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)

### Other Tools & Libraries
- JWT (Authentication)
- Refresh Token Strategy
- ExcelJS (Report Export)
- OpenAI (via Groq API)
- Cloudinary (for image upload)

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/munnadotin/Task-Manager-Application.git
cd Task-Manager-Application

Fronted .env
---
VITE_BACKEND_SERVER_URL=http://localhost:3000/api

Backend .env
---
PORT=3000
CLIENT_URL=http://localhost:5173
MONOGO_URI=
IMAGEKIT_URL_ENDPOINT=
IMAGEKIT_PUBLIC_KEY=
IMAGEKIT_PRIVATE_KEY=
JWT_SECRET=
EMAIL_USER=
EMAIL_PASS=
GROQ_API_KEY=
