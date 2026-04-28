# Customer Management Dashboard

## Project Overview
This is a full-stack web application that allows users to add, view, and delete customer records. The frontend is built using React.js, while the backend uses Node.js and Express.js. Customer data is stored in an in-memory array.

---

## Features
- Add new customers using a form
- View all customers in a table
- Delete customers instantly
- Responsive and clean UI
- Backend APIs with in-memory storage

---

## Tech Stack
### Frontend
- React.js
- Axios
- CSS

### Backend
- Node.js
- Express.js
- UUID
- CORS

---

## API Endpoints

### GET /customers
Returns all customers.

### POST /customers
Adds a new customer.

### DELETE /customers/:id
Deletes a customer by ID.

---

## Setup Instructions

### Backend Setup
```bash
cd backend
npm install
node server.js