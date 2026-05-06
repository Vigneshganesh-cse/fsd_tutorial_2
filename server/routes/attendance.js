const express = require('express');
const router = express.Router();
const {
  getAllAttendance,
  getAttendanceById,
  createAttendance,
  updateAttendance,
  deleteAttendance,
  getAttendanceByStudentId,
} = require('../controllers/attendanceController');

// GET all attendance records
router.get('/', getAllAttendance);

// GET attendance by student ID (must be before /:id to avoid route conflict)
router.get('/student/:studentId', getAttendanceByStudentId);

// GET attendance by ID
router.get('/:id', getAttendanceById);

// POST new attendance record
router.post('/', createAttendance);

// PUT update attendance record
router.put('/:id', updateAttendance);

// DELETE attendance record
router.delete('/:id', deleteAttendance);

module.exports = router;
