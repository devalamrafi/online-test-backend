# 📚 Exam Management Backend API

A backend system for managing **employees, candidates, admins, exams, questions, and exam submissions**.

Built with **Node.js, Express.js, Prisma ORM, PostgreSQL, and Yarn**.

---

## 🚀 Tech Stack

- Node.js
- Express.js
- Yarn
- Prisma ORM
- PostgreSQL

---

## 📁 Features

- 👨‍💼 Employee management
- 🎓 Candidate management
- 🧑‍💻 Admin management
- 📝 Exam creation
- ❓ Question management
- 📤 Exam submission system
- 📊 Exam & question retrieval

---

## 🔐 Authentication

### Login
- POST `/auth/login`

---

## 👥 User Endpoints

### Create Users
- POST `/users/create-candidate`
- POST `/users/create-employee`
- POST `/users/create-admin`

### Get Users
- GET `/users`

---

## 📝 Exam Endpoints

### Create Exam
- POST `/exams/create-exam`

### Create Questions
- POST `/exams/create-questions`

### Get Exams
- GET `/exams`

### Get Questions by Exam ID
- GET `/exams/:examId/questions`

Example:
- GET `/exams/00e31b5f-54ff-418e-aba0-5d5a4898f30e/questions`

### Submit Exam
- POST `/exams/submit-exam`

---

## ⚙️ Project Setup

### 1. Clone Repository
```bash
git clone https://github.com/devalamrafi/online-test-backend
npm install
npx prisma generate
npx prisma migrate dev
npm run dev 

Please import the Postman collection for a better understanding. I have added the env description in the doc file.
