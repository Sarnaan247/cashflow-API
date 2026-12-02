# Student Management Register API

A RESTful API built with **Node.js, Express.js, and MongoDB** for managing student records.

## Technologies
- Node.js
- Express.js
- MongoDB & Mongoose
- bcryptjs
- JSON Web Token (JWT)

## Features
- User registration and login
- Password hashing
- JWT authentication
- Create, view, update and delete student records
- MongoDB database integration

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/students` | View students |
| POST | `/students` | Create student |
| PUT | `/students/:id` | Update student |
| DELETE | `/students/:id` | Delete student |

Student endpoints require JWT authentication.

## Installation

```bash
npm install
```

Create a `.env` file containing:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the server:

```bash
node server.js
```

Server runs on `http://localhost:3000`.