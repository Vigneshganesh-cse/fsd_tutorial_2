# REST API Documentation

Complete API reference for the Student Attendance Portal.

## 📍 Base URL

```
http://localhost:5000/api
```

## 🔐 Content-Type

All requests and responses use JSON format:
```
Content-Type: application/json
```

---

## 📋 Attendance Endpoints

### 1. Get All Attendance Records

**GET** `/attendance`

Fetch all attendance records sorted by date (newest first).

**Request:**
```bash
curl http://localhost:5000/api/attendance
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "6476a1c2b4f5e2c8d9e1a0f1",
      "studentId": "STU001",
      "studentName": "John Doe",
      "studentEmail": "john@example.com",
      "date": "2024-05-05T00:00:00.000Z",
      "status": "Present",
      "notes": "On time",
      "createdAt": "2024-05-05T10:30:00.000Z",
      "updatedAt": "2024-05-05T10:30:00.000Z"
    },
    {
      "_id": "6476a1c2b4f5e2c8d9e1a0f2",
      "studentId": "STU002",
      "studentName": "Jane Smith",
      "studentEmail": "jane@example.com",
      "date": "2024-05-05T00:00:00.000Z",
      "status": "Absent",
      "notes": "",
      "createdAt": "2024-05-05T10:31:00.000Z",
      "updatedAt": "2024-05-05T10:31:00.000Z"
    }
  ],
  "message": "Attendance records fetched successfully"
}
```

**Error (500 Internal Server Error):**
```json
{
  "success": false,
  "message": "Error fetching attendance records",
  "error": "Error message here"
}
```

---

### 2. Get Attendance by ID

**GET** `/attendance/:id`

Fetch a specific attendance record by its MongoDB ID.

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the attendance record

**Request:**
```bash
curl http://localhost:5000/api/attendance/6476a1c2b4f5e2c8d9e1a0f1
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "6476a1c2b4f5e2c8d9e1a0f1",
    "studentId": "STU001",
    "studentName": "John Doe",
    "studentEmail": "john@example.com",
    "date": "2024-05-05T00:00:00.000Z",
    "status": "Present",
    "notes": "On time",
    "createdAt": "2024-05-05T10:30:00.000Z",
    "updatedAt": "2024-05-05T10:30:00.000Z"
  },
  "message": "Attendance record fetched successfully"
}
```

**Error (404 Not Found):**
```json
{
  "success": false,
  "message": "Attendance record not found"
}
```

---

### 3. Get Attendance by Student ID

**GET** `/attendance/student/:studentId`

Fetch all attendance records for a specific student.

**Parameters:**
- `studentId` (string, required) - Student ID (e.g., "STU001")

**Request:**
```bash
curl http://localhost:5000/api/attendance/student/STU001
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "6476a1c2b4f5e2c8d9e1a0f1",
      "studentId": "STU001",
      "studentName": "John Doe",
      "studentEmail": "john@example.com",
      "date": "2024-05-05T00:00:00.000Z",
      "status": "Present",
      "notes": "On time",
      "createdAt": "2024-05-05T10:30:00.000Z",
      "updatedAt": "2024-05-05T10:30:00.000Z"
    }
  ],
  "message": "Attendance records fetched successfully"
}
```

**Error (404 Not Found):**
```json
{
  "success": false,
  "message": "No attendance records found for this student"
}
```

---

### 4. Create New Attendance Record

**POST** `/attendance`

Add a new attendance record to the database.

**Request Body:**
```json
{
  "studentId": "STU001",
  "studentName": "John Doe",
  "studentEmail": "john@example.com",
  "date": "2024-05-05",
  "status": "Present",
  "notes": "On time"
}
```

**Required Fields:**
- `studentId` (string) - Unique student identifier
- `studentName` (string) - Full name of student
- `studentEmail` (string) - Student email address

**Optional Fields:**
- `date` (string, ISO format) - Default: current date
- `status` (string) - Values: "Present", "Absent", "Late" | Default: "Absent"
- `notes` (string) - Additional notes | Default: empty string

**Request (curl):**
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

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "_id": "6476a1c2b4f5e2c8d9e1a0f1",
    "studentId": "STU001",
    "studentName": "John Doe",
    "studentEmail": "john@example.com",
    "date": "2024-05-05T00:00:00.000Z",
    "status": "Present",
    "notes": "On time",
    "createdAt": "2024-05-05T10:30:00.000Z",
    "updatedAt": "2024-05-05T10:30:00.000Z"
  },
  "message": "Attendance record created successfully"
}
```

**Error (400 Bad Request):**
```json
{
  "success": false,
  "message": "Student ID, Name, and Email are required"
}
```

---

### 5. Update Attendance Record (PUT Request)

**PUT** `/attendance/:id`

Update an existing attendance record's status and notes.

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the attendance record

**Request Body:**
```json
{
  "status": "Present",
  "notes": "Updated notes"
}
```

**Required Fields:**
- `status` (string) - Values: "Present", "Absent", "Late"

**Optional Fields:**
- `notes` (string) - Updated notes

**Request (curl):**
```bash
curl -X PUT http://localhost:5000/api/attendance/6476a1c2b4f5e2c8d9e1a0f1 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "Present",
    "notes": "Updated status"
  }'
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "6476a1c2b4f5e2c8d9e1a0f1",
    "studentId": "STU001",
    "studentName": "John Doe",
    "studentEmail": "john@example.com",
    "date": "2024-05-05T00:00:00.000Z",
    "status": "Present",
    "notes": "Updated status",
    "createdAt": "2024-05-05T10:30:00.000Z",
    "updatedAt": "2024-05-05T11:00:00.000Z"
  },
  "message": "Attendance record updated successfully"
}
```

**Error (400 Bad Request):**
```json
{
  "success": false,
  "message": "Status is required"
}
```

**Error (404 Not Found):**
```json
{
  "success": false,
  "message": "Attendance record not found"
}
```

---

### 6. Delete Attendance Record (DELETE Request)

**DELETE** `/attendance/:id`

Delete an attendance record from the database.

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the attendance record

**Request (curl):**
```bash
curl -X DELETE http://localhost:5000/api/attendance/6476a1c2b4f5e2c8d9e1a0f1
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "6476a1c2b4f5e2c8d9e1a0f1",
    "studentId": "STU001",
    "studentName": "John Doe",
    "studentEmail": "john@example.com",
    "date": "2024-05-05T00:00:00.000Z",
    "status": "Present",
    "notes": "On time",
    "createdAt": "2024-05-05T10:30:00.000Z",
    "updatedAt": "2024-05-05T10:30:00.000Z"
  },
  "message": "Attendance record deleted successfully"
}
```

**Error (404 Not Found):**
```json
{
  "success": false,
  "message": "Attendance record not found"
}
```

---

## 🏥 Health Check Endpoint

**GET** `/health`

Check if the server is running.

**Request:**
```bash
curl http://localhost:5000/api/health
```

**Response (200 OK):**
```json
{
  "status": "OK",
  "message": "Server is running",
  "timestamp": "2024-05-05T10:30:00.000Z"
}
```

---

## 📊 Status Values

The `status` field accepts only the following values:

| Status | Description |
|--------|-------------|
| Present | Student was present |
| Absent | Student was absent |
| Late | Student was present but late |

---

## 🔄 HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Internal server error |

---

## 📈 Response Structure

All API responses follow a consistent structure:

**Success Response:**
```json
{
  "success": true,
  "data": { /* actual data */ },
  "message": "Description of what happened"
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

---

## 🔗 JavaScript Fetch Examples

### Fetch All Records
```javascript
fetch('http://localhost:5000/api/attendance')
  .then(response => response.json())
  .then(data => console.log(data.data));
```

### Create Record
```javascript
fetch('http://localhost:5000/api/attendance', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    studentId: 'STU001',
    studentName: 'John Doe',
    studentEmail: 'john@example.com',
    status: 'Present'
  })
})
.then(response => response.json())
.then(data => console.log(data));
```

### Update Record
```javascript
fetch('http://localhost:5000/api/attendance/[ID]', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    status: 'Present',
    notes: 'Updated notes'
  })
})
.then(response => response.json())
.then(data => console.log(data));
```

### Delete Record
```javascript
fetch('http://localhost:5000/api/attendance/[ID]', {
  method: 'DELETE'
})
.then(response => response.json())
.then(data => console.log(data));
```

---

## 🧪 API Testing Tools

Recommended tools for testing the API:

1. **Postman** - https://www.postman.com/
2. **Insomnia** - https://insomnia.rest/
3. **ThunderClient** (VS Code Extension)
4. **curl** - Command line tool
5. **Swagger UI** - For API documentation

---

**API Version:** 1.0.0
**Last Updated:** May 2024
