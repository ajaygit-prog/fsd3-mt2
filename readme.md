# Campus Facility Complaint Management System

A Full Stack Web Development project developed as part of the MT2 Practical Examination.

## Project Overview

The Campus Facility Complaint Management System is a web-based application that allows students to submit complaints related to campus facilities. It also allows complaints to be viewed, searched, filtered, updated, and deleted.

The application uses React.js for the frontend, Node.js and Express.js for the backend, and MongoDB with Mongoose for database management.

## Technologies Used

### Frontend
- React.js
- Vite
- React Router DOM
- JavaScript
- HTML5
- CSS3
- Fetch API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API
- Nodemon
- CORS
- dotenv

## Features

1. Dashboard displaying complaint statistics.
2. Submit new complaints.
3. View all submitted complaints.
4. Search complaints using roll number.
5. Filter complaints by category.
6. Filter complaints by status.
7. View complete complaint details.
8. Update complaint status.
9. Delete complaints.
10. Store complaint records in MongoDB.

## Complaint Categories

- Classroom
- Laboratory
- Library
- Washroom
- Electricity
- Internet
- Other

## Complaint Status

- Pending
- In Progress
- Resolved

New complaints are assigned the default status **Pending**.

## Project Folder Structure

```text
fsd3-mt2/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ComplaintForm.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   └── StatusBadge.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SubmitComplaint.jsx
│   │   │   ├── Complaints.jsx
│   │   │   └── ComplaintDetails.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── complaint.service.js
│   │   │   └── dashboard.service.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── models/
│   │   └── Complaint.js
│   │
│   ├── controllers/
│   │   ├── complaint.controller.js
│   │   └── dashboard.controller.js
│   │
│   ├── routes/
│   │   ├── complaint.routes.js
│   │   └── dashboard.routes.js
│   │
│   ├── server.js
│   ├── package.json
│   ├── .env



Backend URL= https://campus-complaint-backend-uguy.onrender.com

Fronted URL= https://campus-complaint-frontend-gpiu.onrender.com/