import React, { useState } from 'react';

const AttendanceForm = ({ onAddAttendance }) => {
  const [formData, setFormData] = useState({
    studentId: '',
    studentName: '',
    studentEmail: '',
    date: new Date().toISOString().split('T')[0],
    status: 'Absent',
    notes: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate form
    if (!formData.studentId || !formData.studentName || !formData.studentEmail) {
      alert('Please fill in all required fields');
      return;
    }

    // Call parent handler
    onAddAttendance({
      ...formData,
      date: new Date(formData.date),
    });

    // Reset form
    setFormData({
      studentId: '',
      studentName: '',
      studentEmail: '',
      date: new Date().toISOString().split('T')[0],
      status: 'Absent',
      notes: '',
    });
  };

  return (
    <div className="form-container">
      <h2>Add Attendance Record</h2>
      <form className="attendance-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="studentId">Student ID *</label>
          <input
            type="text"
            id="studentId"
            name="studentId"
            value={formData.studentId}
            onChange={handleInputChange}
            placeholder="e.g., STU001"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="studentName">Student Name *</label>
          <input
            type="text"
            id="studentName"
            name="studentName"
            value={formData.studentName}
            onChange={handleInputChange}
            placeholder="e.g., John Doe"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="studentEmail">Student Email *</label>
          <input
            type="email"
            id="studentEmail"
            name="studentEmail"
            value={formData.studentEmail}
            onChange={handleInputChange}
            placeholder="e.g., john@example.com"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleInputChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">Attendance Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleInputChange}
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Late">Late</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
            placeholder="Optional notes..."
            rows="3"
          ></textarea>
        </div>

        <button type="submit" className="submit-btn">
          ➕ Add Attendance
        </button>
      </form>
    </div>
  );
};

export default AttendanceForm;
