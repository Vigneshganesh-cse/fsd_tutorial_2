# React Frontend - Components Guide

Detailed documentation of all React components and their functionality.

## 📁 Components Structure

```
client/src/
├── components/
│   ├── App.js              # Main container component
│   ├── AttendanceForm.js   # Form for adding records
│   └── AttendanceList.js   # Table for displaying records
├── index.js                # React entry point
└── styles.css              # Global styling
```

---

## 🎯 Component Hierarchy

```
App (Main Component)
├── AttendanceForm
│   └── Form Input Fields & Submit Button
└── AttendanceList
    └── Table with Edit/Delete Actions
```

---

## 📋 App.js - Main Container Component

The root component that manages the application state and API communication.

### Props
None - This is the root component.

### State Management

```javascript
const [attendanceList, setAttendanceList] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
```

### Key Methods

#### `fetchAttendance()`
Fetches all attendance records from the server.

```javascript
const fetchAttendance = async () => {
  // Makes GET request to /api/attendance
  // Updates attendanceList state
  // Shows loading/error states
};
```

#### `handleAddAttendance(newRecord)`
Handles adding a new attendance record.

**Parameters:**
- `newRecord` (object) - Form data from AttendanceForm

**Flow:**
1. POST request to `/api/attendance`
2. Updates attendanceList state with new record
3. Shows success alert
4. Clears form in child component

#### `handleUpdateAttendance(id, updatedData)`
Updates an existing attendance record.

**Parameters:**
- `id` (string) - MongoDB record ID
- `updatedData` (object) - Updated status and notes

**Flow:**
1. PUT request to `/api/attendance/:id`
2. Updates specific record in state
3. Shows success alert

#### `handleDeleteAttendance(id)`
Deletes an attendance record.

**Parameters:**
- `id` (string) - MongoDB record ID

**Flow:**
1. Confirms with user
2. DELETE request to `/api/attendance/:id`
3. Removes record from state
4. Shows success alert

### API Integration

```javascript
const API_BASE_URL = 'http://localhost:5000/api/attendance';

// All requests use fetch API
// Responses validated for success flag
// Errors displayed in error-message div
```

### Rendering

```jsx
<div className="app-container">
  <header className="app-header">Header</header>
  <main className="app-main">
    <section className="form-section">
      <AttendanceForm onAddAttendance={handleAddAttendance} />
    </section>
    <section className="list-section">
      <AttendanceList
        attendanceList={attendanceList}
        onUpdateAttendance={handleUpdateAttendance}
        onDeleteAttendance={handleDeleteAttendance}
      />
    </section>
  </main>
  <footer className="app-footer">Footer</footer>
</div>
```

---

## 📝 AttendanceForm.js - Form Component

Handles user input for creating new attendance records.

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `onAddAttendance` | function | Yes | Callback when form is submitted |

### State Management

```javascript
const [formData, setFormData] = useState({
  studentId: '',
  studentName: '',
  studentEmail: '',
  date: new Date().toISOString().split('T')[0], // Today's date
  status: 'Absent',
  notes: '',
});
```

### Form Fields

1. **Student ID** (text input)
   - Placeholder: "e.g., STU001"
   - Required: Yes
   - Type: text

2. **Student Name** (text input)
   - Placeholder: "e.g., John Doe"
   - Required: Yes
   - Type: text

3. **Student Email** (email input)
   - Placeholder: "e.g., john@example.com"
   - Required: Yes
   - Type: email

4. **Date** (date input)
   - Default: Today's date
   - Required: No
   - Type: date

5. **Attendance Status** (select dropdown)
   - Options: Present, Absent, Late
   - Default: Absent
   - Required: No

6. **Notes** (textarea)
   - Placeholder: "Optional notes..."
   - Rows: 3
   - Required: No

### Key Methods

#### `handleInputChange(e)`
Updates form state when user types.

```javascript
const handleInputChange = (e) => {
  const { name, value } = e.target;
  setFormData(prev => ({ ...prev, [name]: value }));
};
```

#### `handleSubmit(e)`
Validates and submits the form.

**Validation:**
- studentId (required)
- studentName (required)
- studentEmail (required)

**Flow:**
1. Prevent default form submission
2. Validate required fields
3. Call `onAddAttendance` prop
4. Reset form to initial state

### Styling Classes

- `.form-container` - Outer wrapper
- `.attendance-form` - Form element (CSS Grid)
- `.form-group` - Each input group
- `.submit-btn` - Submit button

---

## 📊 AttendanceList.js - Table Component

Displays attendance records in a table with edit and delete functionality.

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `attendanceList` | array | Yes | Array of attendance record objects |
| `onUpdateAttendance` | function | Yes | Callback for updating records |
| `onDeleteAttendance` | function | Yes | Callback for deleting records |

### State Management

```javascript
const [editingId, setEditingId] = useState(null);      // Currently editing record ID
const [editData, setEditData] = useState({});          // Edited data
```

### Table Columns

1. **Student ID** - Static display
2. **Name** - Static display
3. **Email** - Static display
4. **Date** - Formatted date (e.g., "May 05, 2024")
5. **Status** - Edit/Display with color badges
6. **Notes** - Edit/Display with textarea
7. **Actions** - Edit/Save/Delete/Cancel buttons

### Key Methods

#### `handleEditClick(record)`
Enables edit mode for a record.

```javascript
const handleEditClick = (record) => {
  setEditingId(record._id);
  setEditData({ status: record.status, notes: record.notes });
};
```

#### `handleEditChange(e)`
Updates edit form data.

```javascript
const handleEditChange = (e) => {
  const { name, value } = e.target;
  setEditData(prev => ({ ...prev, [name]: value }));
};
```

#### `handleSaveClick(id)`
Saves changes and calls parent callback.

```javascript
const handleSaveClick = (id) => {
  onUpdateAttendance(id, editData);
  setEditingId(null);
};
```

#### `formatDate(dateString)`
Formats MongoDB date to readable format.

```javascript
// Input: "2024-05-05T00:00:00.000Z"
// Output: "May 05, 2024"
```

### Status Badge Styling

- **Present** (Green) - ✓ Present
- **Absent** (Red) - ✗ Absent
- **Late** (Yellow) - ⏱ Late

Each has a unique CSS class: `.status-badge.present`, `.status-badge.absent`, `.status-badge.late`

### Table Statistics Footer

Shows counts of:
- Total records
- Present count
- Absent count
- Late count

### Styling Classes

- `.list-container` - Outer wrapper
- `.table-wrapper` - Table scroll container
- `.attendance-table` - Main table element
- `.attendance-row` - Each table row
- `.actions-cell` - Action buttons cell
- `.edit-select` - Edit mode dropdown
- `.edit-textarea` - Edit mode textarea
- `.status-badge` - Status display badges

---

## 🎨 Styling System

### CSS Architecture

The application uses:
- **CSS Grid** for form layout
- **CSS Flexbox** for alignment
- **CSS Variables** for theming (optional)
- **Media Queries** for responsive design
- **CSS Animations** for transitions

### Color Palette

- **Primary Gradient**: #667eea to #764ba2 (Purple)
- **Success (Green)**: #28a745
- **Danger (Red)**: #dc3545
- **Warning (Yellow)**: #ffc107
- **Info (Blue)**: #667eea

### Responsive Breakpoints

```css
/* Tablet (max-width: 768px) */
@media (max-width: 768px) { ... }

/* Mobile (max-width: 480px) */
@media (max-width: 480px) { ... }
```

---

## 🔄 Data Flow

### Adding a Record

```
User fills form
    ↓
AttendanceForm.handleSubmit()
    ↓
Calls App.handleAddAttendance()
    ↓
POST /api/attendance
    ↓
Server creates record
    ↓
Response with new record
    ↓
App updates state
    ↓
AttendanceList re-renders with new record
```

### Updating a Record

```
User clicks Edit
    ↓
AttendanceList.handleEditClick()
    ↓
Shows edit controls
    ↓
User modifies data
    ↓
AttendanceList.handleSaveClick()
    ↓
Calls App.handleUpdateAttendance()
    ↓
PUT /api/attendance/:id
    ↓
Server updates record
    ↓
Response with updated record
    ↓
App updates state
    ↓
AttendanceList re-renders with updated data
```

### Deleting a Record

```
User clicks Delete
    ↓
App.handleDeleteAttendance() with confirmation
    ↓
DELETE /api/attendance/:id
    ↓
Server deletes record
    ↓
Response confirms deletion
    ↓
App removes from state
    ↓
AttendanceList re-renders without deleted record
```

---

## 🧪 Component Testing Tips

### Testing AttendanceForm

```javascript
// Test form submission
const mockCallback = jest.fn();
render(<AttendanceForm onAddAttendance={mockCallback} />);
// Fill form and submit
expect(mockCallback).toHaveBeenCalled();
```

### Testing AttendanceList

```javascript
// Test with sample data
const mockData = [{ _id: '1', studentId: 'STU001', ... }];
render(<AttendanceList attendanceList={mockData} ... />);
// Check if data renders
expect(screen.getByText('STU001')).toBeInTheDocument();
```

### Testing App Component

```javascript
// Mock fetch API
global.fetch = jest.fn();
render(<App />);
// Check initial state and data fetching
```

---

## 🐛 Common Issues & Solutions

### Issue: Form not submitting
**Solution:** Check console for validation errors. Ensure all required fields are filled.

### Issue: Edits not saving
**Solution:** Check if PUT request is successful. Look for error messages in console.

### Issue: Delete not working
**Solution:** User must confirm deletion. Check if DELETE request succeeds.

### Issue: Data not updating on screen
**Solution:** Verify state is being updated in App.js after API response.

### Issue: Dates formatted incorrectly
**Solution:** Check `formatDate()` method in AttendanceList.js

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [CSS Grid Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- [CSS Flexbox Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout)

---

**Last Updated:** May 2024
