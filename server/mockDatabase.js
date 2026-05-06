// In-memory database mock for testing without MongoDB

let attendanceRecords = [];
let nextId = 1;

// Attendance exported as a proper class so that
// `new Attendance({...}).save()` works correctly in the controller.
class Attendance {
  constructor(data) {
    this._id = data._id || String(nextId++);
    this.studentId = data.studentId;
    this.studentName = data.studentName;
    this.studentEmail = data.studentEmail;
    this.date = data.date || new Date();
    this.status = data.status || 'Absent';
    this.notes = data.notes || '';
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }

  // Instance method — persists this record to the in-memory store
  async save() {
    this.updatedAt = new Date();
    const index = attendanceRecords.findIndex(r => r._id === this._id);
    if (index === -1) {
      attendanceRecords.push(this);
    } else {
      attendanceRecords[index] = this;
    }
    return this;
  }

  // Static methods — mirror Mongoose's Model API
  static async find(query = {}) {
    let results = attendanceRecords;
    if (query.studentId) {
      results = results.filter(r => r.studentId === query.studentId);
    }
    return [...results].sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  static async findById(id) {
    return attendanceRecords.find(r => r._id === id) || null;
  }

  static async findByIdAndUpdate(id, data) {
    const index = attendanceRecords.findIndex(r => r._id === id);
    if (index === -1) return null;
    const updated = { ...attendanceRecords[index], ...data, updatedAt: new Date() };
    attendanceRecords[index] = updated;
    return updated;
  }

  static async findByIdAndDelete(id) {
    const index = attendanceRecords.findIndex(r => r._id === id);
    if (index === -1) return null;
    const deleted = attendanceRecords[index];
    attendanceRecords.splice(index, 1);
    return deleted;
  }

  static async create(data) {
    const record = new Attendance(data);
    await record.save();
    return record;
  }
}

module.exports = { Attendance };
