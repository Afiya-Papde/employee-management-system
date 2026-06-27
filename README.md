# 🏢 Employee Management System (HRMS)

A full-stack Human Resource Management System (HRMS) built using React.js, Node.js, Express.js, and MySQL. The application helps organizations efficiently manage employees, attendance, leave requests, payroll, and employee profiles through a modern web interface.

---

## 🚀 Features

### 🔐 Authentication
- Secure Login using JWT Authentication
- Protected Routes
- Session Management

### 👨‍💼 Employee Management
- Add Employee
- Edit Employee
- Delete Employee
- View Employee List
- Search Employees
- Upload Employee Profile Photo

### 📅 Attendance Management
- Mark Daily Attendance
- View Attendance Records
- Attendance Dashboard

### 📝 Leave Management
- Apply Leave
- View Leave Requests
- Leave Status Tracking

### 💰 Payroll Management
- Generate Payroll
- View Payroll Records
- Monthly Salary Management

### 📊 Dashboard
- Total Employees
- Total Departments
- Attendance Summary
- Payroll Summary

### 📁 Reports
- Export Employee Data to Excel

### 📱 Responsive Design
- Mobile Friendly
- Modern UI
- Easy Navigation

---

# 🛠 Tech Stack

## Frontend
- React.js
- React Router DOM
- Axios
- CSS

## Backend
- Node.js
- Express.js
- JWT Authentication
- Multer (Image Upload)

## Database
- MySQL

---

# 📂 Project Structure

```
employee-management-system/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── uploads/
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/Afiya-Papde/employee-management-system.git
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=employee_management

JWT_SECRET=your_secret_key
```

Run Backend

```bash
node server.js
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

# 📷 Screenshots

Add screenshots here after deployment.

Example:

- Login Page
- Dashboard
- Employee List
- Attendance
- Leave Management
- Payroll
- Employee Profile

---

# 🌐 Deployment

Frontend:
- Vercel

Backend:
- Render

Database:
- MySQL

---

# 📌 Future Enhancements

- Role Based Access (Admin / HR / Employee)
- Email Notifications
- PDF Salary Slip
- Attendance Analytics
- Dark Mode
- Calendar Integration
- Notifications
- Employee Performance Module

---

# 👩‍💻 Author

**Afiya Papde**

GitHub:
https://github.com/Afiya-Papde

LinkedIn:
(Add your LinkedIn Profile)

Email:
(Add your Email)

---

# 📄 License

This project is developed for educational and portfolio purposes.

© 2026 Afiya Papde
