// Use mock database if MongoDB is not available
let Attendance;
if (process.env.USE_MOCK_DB === 'true' || process.env.NODE_ENV === 'test') {
  const mockDB = require('../mockDatabase');
  Attendance = mockDB.Attendance;
} else {
  Attendance = require('../models/Attendance');
}

// Get all attendance records
exports.getAllAttendance = async (req, res) => {
  try {
    const attendanceList = await Attendance.find().sort({ date: -1 });
    res.status(200).json({
      success: true,
      data: attendanceList,
      message: 'Attendance records fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching attendance records',
      error: error.message,
    });
  }
};

// Get attendance by ID
exports.getAttendanceById = async (req, res) => {
  try {
    const { id } = req.params;
    const attendance = await Attendance.findById(id);

    if (!attendance) {
      return res.status(404).json({
        success: false,
        message: 'Attendance record not found',
      });
    }

    res.status(200).json({
      success: true,
      data: attendance,
      message: 'Attendance record fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching attendance record',
      error: error.message,
    });
  }
};

// Create new attendance record
exports.createAttendance = async (req, res) => {
  try {
    const { studentId, studentName, studentEmail, date, status, notes } = req.body;

    // Validate required fields
    if (!studentId || !studentName || !studentEmail) {
      return res.status(400).json({
        success: false,
        message: 'Student ID, Name, and Email are required',
      });
    }

    const newAttendance = new Attendance({
      studentId,
      studentName,
      studentEmail,
      date: date || new Date(),
      status: status || 'Absent',
      notes: notes || '',
    });

    const savedAttendance = await newAttendance.save();

    res.status(201).json({
      success: true,
      data: savedAttendance,
      message: 'Attendance record created successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating attendance record',
      error: error.message,
    });
  }
};

// Update attendance record
exports.updateAttendance = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required',
      });
    }

    const updatedAttendance = await Attendance.findByIdAndUpdate(
      id,
      { status, notes: notes || '', updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!updatedAttendance) {
      return res.status(404).json({
        success: false,
        message: 'Attendance record not found',
      });
    }

    res.status(200).json({
      success: true,
      data: updatedAttendance,
      message: 'Attendance record updated successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating attendance record',
      error: error.message,
    });
  }
};

// Delete attendance record
exports.deleteAttendance = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedAttendance = await Attendance.findByIdAndDelete(id);

    if (!deletedAttendance) {
      return res.status(404).json({
        success: false,
        message: 'Attendance record not found',
      });
    }

    res.status(200).json({
      success: true,
      data: deletedAttendance,
      message: 'Attendance record deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting attendance record',
      error: error.message,
    });
  }
};

// Get attendance by student ID
exports.getAttendanceByStudentId = async (req, res) => {
  try {
    const { studentId } = req.params;
    const attendanceRecords = await Attendance.find({ studentId }).sort({ date: -1 });

    if (attendanceRecords.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No attendance records found for this student',
      });
    }

    res.status(200).json({
      success: true,
      data: attendanceRecords,
      message: 'Attendance records fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching attendance records',
      error: error.message,
    });
  }
};
