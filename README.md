# Student Attendance Portal

A modern, full-stack web application for managing student attendance using React.js, Node.js, Express.js, and MongoDB.

## 🎯 Features

✅ **Fetch Attendance List** - GET request to retrieve all attendance records from the server
✅ **Update Attendance Status** - PUT request to update student attendance status
✅ **Delete Records** - DELETE request to remove incorrect attendance records
✅ **Real-Time Display** - Updates without page refresh using React state management
✅ **Responsive Design** - Mobile-friendly UI with modern styling
✅ **Complete REST API** - Full CRUD operations with MongoDB integration

## 📁 Project Structure

```
fsd_tut2/
├── server/                          # Backend (Node.js + Express)
│   ├── config/
│   │   └── db.js                   # MongoDB connection configuration
│   ├── controllers/
│   │   └── attendanceController.js # Business logic for attendance
│   ├── models/
│   │   └── Attendance.js           # MongoDB schema & model
│   ├── routes/
│   │   └── attendance.js           # API route definitions
│   ├── server.js                   # Express app setup
│   ├── package.json                # Backend dependencies
│   └── .env.example                # Environment variables template
│
├── client/                          # Frontend (React.js)
│   ├── public/
│   │   └── index.html              # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── App.js              # Main app component
│   │   │   ├── AttendanceForm.js   # Form to add records
│   │   │   └── AttendanceList.js   # List display with edit/delete
│   │   ├── index.js                # React entry point
│   │   └── styles.css              # Global styles
│   ├── package.json                # Frontend dependencies
│   ├── webpack.config.js           # Webpack build configuration
│   └── .babelrc                    # Babel configuration (optional)
│
└── README.md                        # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- MongoDB (v4.4 or higher) - locally installed or MongoDB Atlas cloud service

### Installation

#### 1. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` folder:

```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/attendance_db
```

For MongoDB Atlas (cloud), use:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/attendance_db
```

#### 2. Frontend Setup

```bash
cd ../client
npm install
```

### Running the Application

#### Start MongoDB (if local)

```bash
mongod
```

#### Start Backend Server

```bash
cd server
npm run dev
```

The server will run on `http://localhost:5000`

#### Start Frontend Development Server (in another terminal)

```bash
cd client
npm start
```

The client will open at `http://localhost:3000`

## 📡 API Endpoints

### Base URL: `http://localhost:5000/api/attendance`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Fetch all attendance records |
| GET | `/:id` | Fetch attendance by ID |
| GET | `/student/:studentId` | Fetch records by student ID |
| POST | `/` | Create new attendance record |
| PUT | `/:id` | Update attendance status |
| DELETE | `/:id` | Delete attendance record |

### Example Requests

#### GET - Fetch all records
```bash
curl http://localhost:5000/api/attendance
```

#### POST - Create new record
```bash
curl -X POST http://localhost:5000/api/attendance \
  -H "Content-Type: application/json" \
  -d '{
    "studentId": "STU001",
    "studentName": "John Doe",
    "studentEmail": "john@example.com",
    "date": "2024-05-05",
    "status": "Present",
    "notes": "On time"
  }'
```

#### PUT - Update attendance status
```bash
curl -X PUT http://localhost:5000/api/attendance/[RECORD_ID] \
  -H "Content-Type: application/json" \
  -d '{
    "status": "Present",
    "notes": "Updated status"
  }'
```

#### DELETE - Delete a record
```bash
curl -X DELETE http://localhost:5000/api/attendance/[RECORD_ID]
```

## 🏗️ Application Architecture

### Frontend (React)

```
App.js (Main Component)
├── AttendanceForm (Add new records)
│   ├── Handles form submission
│   ├── POST request to create record
│   └── Clears form on success
│
└── AttendanceList (Display & manage records)
    ├── Displays all records in table
    ├── Edit functionality (PUT request)
    ├── Delete functionality (DELETE request)
    └── Real-time updates without refresh
```

### Backend (Node.js + Express)

```
server.js (Express App)
├── MongoDB Connection (config/db.js)
├── Routes (routes/attendance.js)
│   └── Controllers (controllers/attendanceController.js)
│       └── Models (models/Attendance.js)
│           └── MongoDB Database
└── Error Handling & Middleware
```

## 📊 Data Model

### Attendance Schema

```javascript
{
  _id: ObjectId,
  studentId: String (required),
  studentName: String (required),
  studentEmail: String (required),
  date: Date (default: current date),
  status: String enum ['Present', 'Absent', 'Late'],
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🎨 UI Features

- **Modern Gradient Design** - Professional purple gradient theme
- **Responsive Table** - Scrollable on mobile devices
- **Status Badges** - Color-coded attendance status
- **Edit Mode** - Inline editing for attendance records
- **Statistics** - Real-time count of Present, Absent, and Late
- **Error Handling** - User-friendly error messages
- **Loading States** - Visual feedback during data fetching

## 🔧 Technologies Used

### Frontend
- **React.js** - UI library
- **Webpack** - Module bundler
- **Babel** - JavaScript transpiler
- **CSS3** - Styling

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

## 📝 Development Guide

### Adding a New Feature

1. **Frontend**: Add new component in `client/src/components/`
2. **Backend**: Create new route and controller in `server/routes/` and `server/controllers/`
3. **Database**: Update model in `server/models/` if needed
4. **API**: Call new endpoint from React components

### Common Tasks

**To add a new field to attendance:**
1. Update `server/models/Attendance.js` schema
2. Update `server/controllers/attendanceController.js` to handle new field
3. Update form in `client/src/components/AttendanceForm.js`
4. Update table in `client/src/components/AttendanceList.js`

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running (`mongod` command)
- Check connection string in `.env` file
- Verify MongoDB is installed

### Port Already in Use
- Change PORT in `.env` file
- Or kill the process using the port

### CORS Errors
- Ensure backend server is running on `http://localhost:5000`
- Check webpack proxy configuration in `client/webpack.config.js`

### Dependencies Not Installing
- Delete `node_modules` folder
- Run `npm cache clean --force`
- Run `npm install` again

## 📦 Building for Production

### Frontend
```bash
cd client
npm run build
```

This creates an optimized bundle in `client/public/`

### Backend
Set `NODE_ENV=production` in `.env` file and deploy to a server.

## 📄 License

This project is open source and available under the ISC License.

## 👨‍💻 Author

Created as a Full Stack Development Tutorial

---

**Happy Coding! 🚀**
