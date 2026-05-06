import React, { useState, useEffect } from 'react';
import AttendanceList from './AttendanceList';
import AttendanceForm from './AttendanceForm';
import '../styles.css';

const App = () => {
  const [attendanceList, setAttendanceList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const API_BASE_URL = 'http://localhost:5000/api/attendance';

  // Fetch attendance list from server
  const fetchAttendance = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch attendance records');
      }
      const result = await response.json();
      if (result.success) {
        setAttendanceList(result.data);
      } else {
        setError(result.message || 'Error fetching attendance');
      }
    } catch (err) {
      setError(err.message || 'Error fetching attendance records');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch attendance on component mount
  useEffect(() => {
    fetchAttendance();
  }, []);

  // Handle add attendance record
  const handleAddAttendance = async (newRecord) => {
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newRecord),
      });

      if (!response.ok) {
        throw new Error('Failed to create attendance record');
      }

      const result = await response.json();
      if (result.success) {
        setAttendanceList([result.data, ...attendanceList]);
        alert('Attendance record added successfully!');
      } else {
        setError(result.message || 'Error adding attendance');
      }
    } catch (err) {
      setError(err.message || 'Error adding attendance record');
      console.error('Add error:', err);
    }
  };

  // Handle update attendance status
  const handleUpdateAttendance = async (id, updatedData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedData),
      });

      if (!response.ok) {
        throw new Error('Failed to update attendance record');
      }

      const result = await response.json();
      if (result.success) {
        // Update the list with the new data
        setAttendanceList(
          attendanceList.map((record) =>
            record._id === id ? result.data : record
          )
        );
        alert('Attendance record updated successfully!');
      } else {
        setError(result.message || 'Error updating attendance');
      }
    } catch (err) {
      setError(err.message || 'Error updating attendance record');
      console.error('Update error:', err);
    }
  };

  // Handle delete attendance record
  const handleDeleteAttendance = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
          method: 'DELETE',
        });

        if (!response.ok) {
          throw new Error('Failed to delete attendance record');
        }

        const result = await response.json();
        if (result.success) {
          setAttendanceList(
            attendanceList.filter((record) => record._id !== id)
          );
          alert('Attendance record deleted successfully!');
        } else {
          setError(result.message || 'Error deleting attendance');
        }
      } catch (err) {
        setError(err.message || 'Error deleting attendance record');
        console.error('Delete error:', err);
      }
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📚 Student Attendance Portal</h1>
        <p>Manage Student Attendance Efficiently</p>
      </header>

      <main className="app-main">
        {error && <div className="error-message">{error}</div>}

        <section className="form-section">
          <AttendanceForm onAddAttendance={handleAddAttendance} />
        </section>

        <section className="list-section">
          <div className="list-header">
            <h2>Attendance Records</h2>
            <button className="refresh-btn" onClick={fetchAttendance} disabled={loading}>
              {loading ? 'Loading...' : '🔄 Refresh'}
            </button>
          </div>

          {loading ? (
            <div className="loading">Loading attendance records...</div>
          ) : attendanceList.length === 0 ? (
            <div className="empty-state">
              <p>No attendance records found. Add one to get started!</p>
            </div>
          ) : (
            <AttendanceList
              attendanceList={attendanceList}
              onUpdateAttendance={handleUpdateAttendance}
              onDeleteAttendance={handleDeleteAttendance}
            />
          )}
        </section>
      </main>

      <footer className="app-footer">
        <p>&copy; 2024 Student Attendance Portal. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
