# SSM – Recruiter & Job Management Platform

SSM is a full-stack recruiter platform that allows organizations to create and manage job listings, review candidate applications, and securely handle recruitment workflows through a modern web interface.

The project is built with a **React + Vite frontend** and a **Node.js + Express backend**, using **MongoDB** as the database.

---

## 🌐 Live Preview

> Deployment links will be added after the application is deployed.

---

## ✨ Features

* Recruiter dashboard for managing job listings
* Create, edit, and delete job postings
* Candidate application management
* Resume upload support
* Secure authentication using JWT
* Password hashing with bcrypt
* API protection using Helmet and rate limiting
* Responsive UI with Tailwind CSS
* Smooth UI animations using Framer Motion

---

## 🧱 Tech Stack

| Layer          | Technology                                  |
| -------------- | ------------------------------------------- |
| Frontend       | React 19, Vite, Tailwind CSS, Framer Motion |
| Backend        | Node.js, Express 5, Mongoose                |
| Database       | MongoDB Atlas                               |
| Authentication | JWT (JSON Web Tokens) + bcryptjs            |
| Security       | Helmet, CORS, express-rate-limit            |
| File Upload    | Multer                                      |

---

## 📁 Project Structure

```
ssm-project/
├── client/          # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   └── services/
│   └── .env.example
│
├── server/          # Express backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   └── .env.example
│
└── docs/            # Documentation and screenshots
```

---

## 🚀 Getting Started

### Prerequisites

* Node.js ≥ 18
* npm ≥ 9
* MongoDB Atlas cluster (or local MongoDB instance)

---

### 1. Clone the Repository

```bash
git clone https://github.com/sarxvesh/ssm-project.git
cd ssm-project
```

---

### 2. Setup the Server

```bash
cd server
cp .env.example .env
```

Fill in the required environment variables inside `.env`.

Then install dependencies and start the server:

```bash
npm install
npm run dev
```

The backend API will run on:

```
http://localhost:5000
```

---

### 3. Setup the Client

```bash
cd client
cp .env.example .env
```

Fill in the required variables.

Install dependencies and start the frontend:

```bash
npm install
npm run dev
```

The frontend will run on:

```
http://localhost:5173
```

---

## 🔐 Environment Variables

Environment variables are required for both the client and server.

See the example files for details:

* `server/.env.example`
* `client/.env.example`

These include configuration for:

* MongoDB connection
* JWT authentication
* Admin credentials
* API configuration

---

## 🌱 Seeding Admin User

After setting the `ADMIN_*` variables in `server/.env`, run:

```bash
cd server
node scripts/seedAdmin.js
```

This will create the initial admin user for the system.

---

## 📸 Screenshots

Screenshots of the application can be added inside the `docs/` folder.

Example:

```
docs/screenshots/dashboard.png
docs/screenshots/jobs.png
```

---

## 📜 License

This project is built for **educational and portfolio purposes**.

---

## 👨‍💻 Author

**Sarvesh**

GitHub: https://github.com/sarxvesh
