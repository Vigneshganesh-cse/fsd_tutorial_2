# 🚀 Quick Start Guide

Get the Student Attendance Portal running in 5 minutes!

## ⚡ Prerequisites Check

```bash
node --version      # Should be v14+
npm --version       # Should be v6+
```

## 📝 Step-by-Step Setup

### 1. Start MongoDB

**Windows (installed locally):**
```bash
mongod
```

**Mac:**
```bash
brew services start mongodb-community
```

**Or use MongoDB Atlas (cloud):**
No action needed - will use cloud connection string

### 2. Setup Backend (Terminal 1)

```bash
cd server
npm install
```

Create `.env` file:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/attendance_db
```

Start server:
```bash
npm run dev
```

Expected output:
```
Server is running on port 5000
MongoDB Connected: localhost
```

### 3. Setup Frontend (Terminal 2)

```bash
cd client
npm install
npm start
```

Browser opens automatically at `http://localhost:3000`

## ✅ Verify Everything Works

### Test 1: Backend Health Check
```bash
curl http://localhost:5000/api/health
```

Should return:
```json
{"status":"OK","message":"Server is running",...}
```

### Test 2: Frontend Loads
- Visit http://localhost:3000
- Should see attendance form and table

### Test 3: Add a Record
1. Fill in the form:
   - Student ID: `STU001`
   - Name: `John Doe`
   - Email: `john@example.com`
   - Status: `Present`

2. Click "Add Attendance"
3. Record appears in table immediately ✓

### Test 4: Update Record
1. Click "Edit" on any record
2. Change status to "Absent"
3. Click "Save"
4. Record updates instantly ✓

### Test 5: Delete Record
1. Click "Delete" on any record
2. Confirm deletion
3. Record disappears ✓

## 🎯 Project Structure

```
fsd_tut2/
├── server/              ← Backend (Node.js + Express)
│   ├── config/          ← Database config
│   ├── models/          ← Data schemas
│   ├── routes/          ← API endpoints
│   ├── controllers/     ← Business logic
│   └── server.js        ← Main app
│
├── client/              ← Frontend (React)
│   ├── src/
│   │   ├── components/  ← React components
│   │   ├── index.js     ← Entry point
│   │   └── styles.css   ← Styling
│   └── public/          ← Static files
│
└── Documentation files
    ├── README.md
    ├── INSTALLATION_GUIDE.md
    ├── API_DOCUMENTATION.md
    ├── BACKEND_GUIDE.md
    └── FRONTEND_GUIDE.md
```

## 📡 API Quick Reference

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/attendance` | Fetch all records |
| POST | `/api/attendance` | Create record |
| PUT | `/api/attendance/:id` | Update record |
| DELETE | `/api/attendance/:id` | Delete record |

## 🔧 Common Commands

### Backend
```bash
npm install           # Install dependencies
npm run dev          # Start with auto-reload
npm start            # Start production
```

### Frontend
```bash
npm install           # Install dependencies
npm start            # Start dev server (http://localhost:3000)
npm run build        # Build for production
```

## 🐛 Troubleshooting

### Problem: "Cannot connect to MongoDB"
**Solution:** Start MongoDB first
```bash
mongod          # Windows
# or
brew services start mongodb-community  # Mac
```

### Problem: "Port 5000 already in use"
**Solution:** Change port in `server/.env`
```
PORT=5001
```

### Problem: "npm install fails"
**Solution:** Clean and reinstall
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Problem: CORS errors in browser
**Solution:** Ensure both servers running:
- Backend: http://localhost:5000 (check in terminal)
- Frontend: http://localhost:3000 (check in browser)

## 📚 Learn More

- **Backend Details** → Read [BACKEND_GUIDE.md](BACKEND_GUIDE.md)
- **Frontend Details** → Read [FRONTEND_GUIDE.md](FRONTEND_GUIDE.md)
- **API Reference** → Read [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- **Full Setup Guide** → Read [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md)

## 💡 Next Steps

1. ✅ Get the app running (done!)
2. 📝 Add more students to test
3. 🎨 Customize the styling in `client/src/styles.css`
4. 🔐 Add user authentication (optional)
5. 📊 Add analytics/reports (optional)
6. 🚀 Deploy to production

## 📞 Need Help?

1. Check the relevant guide document
2. Review error messages in browser console (F12)
3. Check terminal output for backend errors
4. Verify MongoDB is running
5. Verify environment variables in `.env` files

---

**You're all set! Happy coding! 🎉**

**Quick Links:**
- 🌐 Frontend: http://localhost:3000
- 🔌 Backend: http://localhost:5000
- 📖 Documentation: See README.md
