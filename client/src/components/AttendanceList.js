import React, { useState } from 'react';

const AttendanceList = ({ attendanceList, onUpdateAttendance, onDeleteAttendance }) => {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const handleEditClick = (record) => {
    setEditingId(record._id);
    setEditData({
      status: record.status,
      notes: record.notes,
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveClick = (id) => {
    onUpdateAttendance(id, editData);
    setEditingId(null);
  };

  const handleCancelClick = () => {
    setEditingId(null);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };


  return (
    <div className="list-container">
      <div className="table-wrapper">
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Date</th>
              <th>Status</th>
              <th>Notes</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {attendanceList.map((record) => (
              <tr key={record._id} className="attendance-row">
                <td>{record.studentId}</td>
                <td>{record.studentName}</td>
                <td>{record.studentEmail}</td>
                <td>{formatDate(record.date)}</td>
                <td>
                  {editingId === record._id ? (
                    <select
                      name="status"
                      value={editData.status}
                      onChange={handleEditChange}
                      className="edit-select"
                    >
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                      <option value="Late">Late</option>
                    </select>
                  ) : (
                    <span
                      className={`status-badge ${record.status.toLowerCase()}`}
                    >
                      {record.status === 'Present' && '✓ '}
                      {record.status === 'Absent' && '✗ '}
                      {record.status === 'Late' && '⏱ '}
                      {record.status}
                    </span>
                  )}
                </td>
                <td className="notes-cell">
                  {editingId === record._id ? (
                    <textarea
                      name="notes"
                      value={editData.notes}
                      onChange={handleEditChange}
                      className="edit-textarea"
                      rows="2"
                    />
                  ) : (
                    <span className="notes-text">
                      {record.notes || 'No notes'}
                    </span>
                  )}
                </td>
                <td className="actions-cell">
                  {editingId === record._id ? (
                    <div className="edit-actions">
                      <button
                        className="action-btn save-btn"
                        onClick={() => handleSaveClick(record._id)}
                        title="Save changes"
                      >
                        💾 Save
                      </button>
                      <button
                        className="action-btn cancel-btn"
                        onClick={handleCancelClick}
                        title="Cancel editing"
                      >
                        ✕ Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="row-actions">
                      <button
                        className="action-btn edit-btn"
                        onClick={() => handleEditClick(record)}
                        title="Edit record"
                      >
                        ✎ Edit
                      </button>
                      <button
                        className="action-btn delete-btn"
                        onClick={() => onDeleteAttendance(record._id)}
                        title="Delete record"
                      >
                        🗑 Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="list-footer">
        <p className="record-count">
          Total Records: <strong>{attendanceList.length}</strong>
        </p>
        <div className="statistics">
          <span className="stat present">
            Present: {attendanceList.filter((r) => r.status === 'Present').length}
          </span>
          <span className="stat absent">
            Absent: {attendanceList.filter((r) => r.status === 'Absent').length}
          </span>
          <span className="stat late">
            Late: {attendanceList.filter((r) => r.status === 'Late').length}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AttendanceList;
