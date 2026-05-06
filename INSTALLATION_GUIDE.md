# Installation & Setup Guide

Complete step-by-step guide to set up and run the Student Attendance Portal.

## 📋 Prerequisites

Ensure you have the following installed on your system:

- **Node.js** v14+ ([Download](https://nodejs.org/))
- **npm** v6+ (comes with Node.js)
- **MongoDB** v4.4+ ([Download](https://www.mongodb.com/try/download/community))
- **Git** (optional, for version control)

### Verify Installation

```bash
node --version      # Should show v14 or higher
npm --version       # Should show v6 or higher
mongod --version    # Should show MongoDB version
```

## 🔧 Backend Installation

### Step 1: Navigate to Server Directory

```bash
cd server
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- express - Web framework
- mongoose - MongoDB ODM
- cors - Cross-origin middleware
- dotenv - Environment variables
- nodemon - Development auto-reload (dev dependency)

### Step 3: Create Environment File

Create a file named `.env` in the `server` folder:

```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/attendance_db
```

**Alternative - Using MongoDB Atlas (Cloud):**

```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/attendance_db?retryWrites=true&w=majority
```

### Step 4: Start MongoDB

**On Windows (if installed locally):**
```bash
mongod
```

**On Mac:**
```bash
brew services start mongodb-community
```

**Or use MongoDB Atlas:**
No local setup needed if using cloud service. Just ensure your connection string is correct in `.env`.

### Step 5: Start the Server

```bash
npm run dev
```

You should see:
```
Server is running on port 5000
MongoDB Connected: localhost
```

The server is now ready at `http://localhost:5000`

## 🎨 Frontend Installation

### Step 1: Navigate to Client Directory

```bash
cd client
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- react - UI library
- react-dom - React DOM rendering
- webpack - Module bundler
- babel - JavaScript transpiler
- loaders - CSS and file loaders
- webpack-dev-server - Development server

### Step 3: Start Development Server

```bash
npm start
```

This will:
- Start webpack-dev-server on `http://localhost:3000`
- Open your browser automatically
- Enable hot module reloading (auto-refresh on code changes)

## ✅ Verification

### Check Backend API

Open a new terminal and test:

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "OK",
  "message": "Server is running",
  "timestamp": "2024-05-05T..."
}
```

### Check Frontend

Open browser: `http://localhost:3000`

You should see the Student Attendance Portal UI with the form and empty list.

## 🚀 Running Both Simultaneously

### Terminal 1 - Backend
```bash
cd server
npm run dev
```

### Terminal 2 - Frontend
```bash
cd client
npm start
```

### Terminal 3 - MongoDB (if local)
```bash
mongod
```

## 📦 Production Build

### Build Frontend for Production

```bash
cd client
npm run build
```

This creates an optimized bundle in `client/public/bundle.js`

### Deploy Backend

1. Set `NODE_ENV=production` in `.env`
2. Deploy to server (Heroku, AWS, Azure, DigitalOcean, etc.)
3. Set up MongoDB on production server or use MongoDB Atlas

## 🔍 Common Issues & Solutions

### Issue 1: "Port 5000 already in use"
**Solution:** Change PORT in `.env` file:
```
PORT=5001
```
Then restart the server.

### Issue 2: "MongoDB connection failed"
**Solution:**
- Check if `mongod` is running
- Verify connection string in `.env`
- Ensure MongoDB is installed correctly

### Issue 3: "npm ERR! code ENOENT"
**Solution:**
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Issue 4: "CORS errors in browser console"
**Solution:** Ensure:
1. Backend is running on `http://localhost:5000`
2. Frontend webpack proxy is configured correctly
3. Check `client/webpack.config.js` proxy settings

### Issue 5: "webpack not found" error
**Solution:**
```bash
cd client
npm install
npm start
```

### Issue 6: "Cannot find module 'react'"
**Solution:**
```bash
cd client
rm -rf node_modules
npm install
```

## 📱 Testing the Application

### Add Attendance Record
1. Fill in the form with:
   - Student ID: `STU001`
   - Student Name: `John Doe`
   - Student Email: `john@example.com`
   - Status: `Present`
2. Click "Add Attendance" button
3. Record should appear in the table instantly

### Update Attendance
1. Click "Edit" button on any record
2. Change status and notes
3. Click "Save" button
4. Record updates instantly

### Delete Attendance
1. Click "Delete" button on any record
2. Confirm deletion in popup
3. Record is removed instantly

## 🛠️ Advanced Configuration

### Configure MongoDB Connection Pool
Edit `server/config/db.js`:
```javascript
const conn = await mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  maxPoolSize: 10,
  minPoolSize: 5,
});
```

### Enable HTTPS for Production
Use environment variables and configure Express with HTTPS.

### Add Authentication
Install `jsonwebtoken` and `bcryptjs` for secure authentication.

## 📚 Next Steps

1. **Customize the UI** - Edit `client/src/styles.css`
2. **Add Authentication** - Implement user login
3. **Add Validation** - Server-side input validation
4. **Add Testing** - Jest, Mocha for unit tests
5. **Deploy** - Push to production server

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review console logs for errors
3. Check MongoDB connection
4. Verify all dependencies are installed

---

**Happy Coding! 🎉**
