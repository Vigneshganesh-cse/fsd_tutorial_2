# Node.js/Express Backend - API Guide

Complete documentation of the backend server architecture and implementation.

## 📁 Backend Structure

```
server/
├── config/
│   └── db.js                       # MongoDB connection
├── models/
│   └── Attendance.js               # Mongoose schema
├── routes/
│   └── attendance.js               # Route definitions
├── controllers/
│   └── attendanceController.js    # Business logic
├── server.js                       # Express app setup
├── package.json                    # Dependencies
├── .env.example                    # Environment template
└── .env                           # Environment variables (create this)
```

---

## 🔧 Core Files

### server.js - Application Entry Point

Main Express server setup file.

**Key Features:**
- Express app initialization
- CORS middleware configuration
- JSON body parsing
- Route registration
- Error handling
- Server startup

**Middleware Stack:**
```javascript
// Order matters!
cors()                    // Enable CORS
express.json()           // Parse JSON body
express.urlencoded()     // Parse URL-encoded body
routes                   // API routes
errorHandler             // Error handling
```

**Key Endpoints:**
```javascript
app.get('/api/health')   // Health check
app.use('/api/attendance', attendanceRoutes)  // Attendance routes
```

**Server Startup:**
```javascript
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

---

### config/db.js - Database Connection

Handles MongoDB connection setup using Mongoose.

**Function:** `connectDB()`

**Process:**
1. Reads MONGODB_URI from environment
2. Connects to MongoDB using Mongoose
3. Logs connection status
4. Returns connection object
5. Exits on connection failure

**Configuration Options:**
```javascript
{
  useNewUrlParser: true,
  useUnifiedTopology: true,
  maxPoolSize: 10,        // Maximum concurrent connections
  minPoolSize: 5,         // Minimum concurrent connections
}
```

**Connection Strings:**

Local MongoDB:
```
mongodb://localhost:27017/attendance_db
```

MongoDB Atlas (Cloud):
```
mongodb+srv://username:password@cluster.mongodb.net/attendance_db
```

---

### models/Attendance.js - Database Schema

Defines the structure of attendance records in MongoDB.

**Schema Fields:**

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `studentId` | String | Yes | - | Unique student identifier |
| `studentName` | String | Yes | - | Student's full name |
| `studentEmail` | String | Yes | - | Student's email address |
| `date` | Date | No | Date.now | Attendance date |
| `status` | String (enum) | No | "Absent" | Present/Absent/Late |
| `notes` | String | No | "" | Additional notes |
| `createdAt` | Date | No | Date.now | Record creation timestamp |
| `updatedAt` | Date | No | Date.now | Record update timestamp |

**Mongoose Enum Validation:**
```javascript
status: {
  type: String,
  enum: ['Present', 'Absent', 'Late'],
  default: 'Absent'
}
```

**Pre-save Middleware:**
```javascript
// Automatically updates updatedAt timestamp before saving
attendanceSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});
```

**Model Export:**
```javascript
module.exports = mongoose.model('Attendance', attendanceSchema);
// Creates 'attendances' collection in MongoDB
```

---

### routes/attendance.js - API Routes

Defines all HTTP routes for attendance management.

**Route Definitions:**

```javascript
// GET all records
GET /attendance

// GET single record by ID
GET /attendance/:id

// GET records by student ID
GET /attendance/student/:studentId

// POST new record
POST /attendance

// PUT update record
PUT /attendance/:id

// DELETE record
DELETE /attendance/:id
```

**Router Setup:**
```javascript
const router = express.Router();
// All routes automatically prefixed with /api/attendance
```

**Route Handlers:**
Each route calls corresponding controller function.

---

### controllers/attendanceController.js - Business Logic

Contains all business logic for attendance operations.

#### 1. getAllAttendance()

**HTTP:** GET `/attendance`

**Logic:**
```javascript
1. Query all documents from Attendance collection
2. Sort by date (newest first)
3. Return paginated response
4. Handle errors
```

**Response:**
- Status: 200
- Data: Array of attendance records
- Message: Success message

---

#### 2. getAttendanceById()

**HTTP:** GET `/attendance/:id`

**Logic:**
```javascript
1. Extract id from request params
2. Query by MongoDB ObjectId
3. Return single record or 404
4. Handle errors
```

**Response:**
- Status: 200 or 404
- Data: Single attendance record
- Message: Success or error message

---

#### 3. getAttendanceByStudentId()

**HTTP:** GET `/attendance/student/:studentId`

**Logic:**
```javascript
1. Extract studentId from request params
2. Query all records with matching studentId
3. Sort by date (newest first)
4. Return array or 404 if none found
5. Handle errors
```

**Response:**
- Status: 200 or 404
- Data: Array of records for student
- Message: Success or error message

---

#### 4. createAttendance()

**HTTP:** POST `/attendance`

**Validation:**
```javascript
Required fields:
- studentId
- studentName
- studentEmail

Optional fields:
- date (defaults to now)
- status (defaults to "Absent")
- notes (defaults to "")
```

**Logic:**
```javascript
1. Extract data from request body
2. Validate required fields
3. Create new Attendance document
4. Save to database
5. Return created record with _id
6. Handle errors
```

**Error Handling:**
- 400: Missing required fields
- 500: Database error

---

#### 5. updateAttendance()

**HTTP:** PUT `/attendance/:id`

**Validation:**
```javascript
Required fields:
- status (Present/Absent/Late)

Optional fields:
- notes
```

**Logic:**
```javascript
1. Extract id and update data
2. Validate status field
3. Find and update document
4. Return updated record
5. Handle not found (404)
6. Handle validation errors (400)
```

**Updates:**
- status field
- notes field
- updatedAt timestamp (automatic)

---

#### 6. deleteAttendance()

**HTTP:** DELETE `/attendance/:id`

**Logic:**
```javascript
1. Extract id from request params
2. Find and delete document
3. Return deleted document
4. Handle not found (404)
5. Handle errors
```

**Response:**
- Status: 200
- Data: Deleted record (for confirmation)
- Message: Deletion confirmation

---

## 🌐 CORS Configuration

**Current Setup:**
```javascript
const cors = require('cors');
app.use(cors());  // Allow all origins
```

**Production Configuration:**
```javascript
app.use(cors({
  origin: ['https://yourdomain.com'],
  credentials: true
}));
```

---

## 📊 Response Structure

### Success Response

```json
{
  "success": true,
  "data": { /* actual data */ },
  "message": "Operation successful"
}
```

### Error Response

```json
{
  "success": false,
  "message": "User-friendly error message",
  "error": "Detailed error information"
}
```

---

## 🔍 Error Handling

### HTTP Status Codes

| Code | Scenario |
|------|----------|
| 200 | Successful GET/PUT/DELETE |
| 201 | Successful POST (resource created) |
| 400 | Invalid input/validation error |
| 404 | Resource not found |
| 500 | Server/database error |

### Error Handling Middleware

```javascript
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
    error: err.message
  });
});
```

---

## 🚀 Deployment Considerations

### Environment Variables

Create `.env` file:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/attendance_db
```

### Production Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set environment variables:**
   ```bash
   export NODE_ENV=production
   export MONGODB_URI=mongodb+srv://...
   export PORT=5000
   ```

3. **Start server:**
   ```bash
   npm start
   ```

### Suggested Hosting

- **Heroku** - Easy Node.js deployment
- **AWS EC2** - Full control
- **DigitalOcean** - Affordable VPS
- **Render** - Modern cloud platform
- **Railway** - Simple deployment

---

## 📝 Adding New Features

### Add New Field to Schema

1. **Update model:**
   ```javascript
   // server/models/Attendance.js
   newField: {
     type: String,
     required: false,
     default: ''
   }
   ```

2. **Update controller:**
   ```javascript
   // server/controllers/attendanceController.js
   // Extract and use newField in create/update methods
   ```

3. **Update routes (if needed):**
   ```javascript
   // Routes remain same, controller handles new field
   ```

### Add New Endpoint

1. **Create controller function:**
   ```javascript
   exports.newEndpoint = async (req, res) => {
     // Logic here
   };
   ```

2. **Add route:**
   ```javascript
   router.get('/new-route', newEndpoint);
   ```

3. **Test with curl or Postman**

---

## 🧪 Testing the API

### Using curl

```bash
# Get all records
curl http://localhost:5000/api/attendance

# Create record
curl -X POST http://localhost:5000/api/attendance \
  -H "Content-Type: application/json" \
  -d '{"studentId":"STU001",...}'

# Update record
curl -X PUT http://localhost:5000/api/attendance/[ID] \
  -H "Content-Type: application/json" \
  -d '{"status":"Present"}'

# Delete record
curl -X DELETE http://localhost:5000/api/attendance/[ID]
```

### Using Postman

1. Import collection from API_DOCUMENTATION.md
2. Set base URL: http://localhost:5000/api
3. Test each endpoint
4. Verify responses

---

## 🐛 Debugging

### Enable Detailed Logging

```javascript
// In server.js
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});
```

### Check Database

```bash
# Connect to MongoDB
mongo

# Use database
use attendance_db

# View collection
db.attendances.find().pretty()
```

### Check Environment Variables

```javascript
console.log('MongoDB URI:', process.env.MONGODB_URI);
console.log('Port:', process.env.PORT);
console.log('Node Env:', process.env.NODE_ENV);
```

---

## 📚 Dependencies

### Core Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| express | ^4.18.2 | Web framework |
| mongoose | ^7.0.0 | MongoDB ODM |
| cors | ^2.8.5 | Cross-origin middleware |
| dotenv | ^16.0.3 | Environment variables |

### Dev Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| nodemon | ^2.0.20 | Auto-reload on file changes |

---

## 🔒 Security Best Practices

### Current Implementation
- CORS enabled for all origins (development only)
- Basic error handling
- Input validation for required fields

### Recommended Enhancements
- Add authentication (JWT)
- Add authorization checks
- Implement rate limiting
- Add input sanitization
- Use HTTPS
- Add logging service
- Implement caching

---

## 📞 Troubleshooting

### Connection Issues
1. Verify MongoDB is running
2. Check MONGODB_URI in .env
3. Verify credentials if using MongoDB Atlas

### Port Already in Use
1. Change PORT in .env
2. Or kill process on that port

### Dependencies Not Found
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

---

**Backend Version:** 1.0.0
**Last Updated:** May 2024
