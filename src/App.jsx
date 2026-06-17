import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    roll: "",
    className: "",
    section: "",
    date: new Date().toISOString().split("T")[0],
    status: "Present",
    remarks: "",
  });

  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAdd = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.roll || !formData.className || !formData.section || !formData.date) {
      setError("Please fill all required fields.");
      return;
    }

    setStudents((prev) => [...prev, formData]);
    setError("");

    setFormData({
      name: "",
      roll: "",
      className: "",
      section: "",
      date: new Date().toISOString().split("T")[0],
      status: "Present",
      remarks: "",
    });
  };

  const presentCount = students.filter((s) => s.status === "Present").length;
  const absentCount = students.filter((s) => s.status === "Absent").length;
  const totalCount = students.length;

  return (
    <div className="app-shell">
      <div className="attendance-card">
        <div className="header">
          <div>
            <p className="eyebrow">Classroom tracker</p>
            <h1>Student Attendance</h1>
            <p className="subtext">Add student records and track daily presence quickly.</p>
          </div>
        </div>

        <form onSubmit={handleAdd} className="attendance-form">
          <fieldset>
            <legend>Student details</legend>

            <div className="grid two">
              <div className="field">
                <label htmlFor="name">Student Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter student name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="roll">Roll Number</label>
                <input
                  id="roll"
                  name="roll"
                  type="text"
                  placeholder="Enter roll number"
                  value={formData.roll}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="grid three">
              <div className="field">
                <label htmlFor="className">Class</label>
                <input
                  id="className"
                  name="className"
                  type="text"
                  placeholder="e.g. 10"
                  value={formData.className}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="section">Section</label>
                <input
                  id="section"
                  name="section"
                  type="text"
                  placeholder="e.g. A"
                  value={formData.section}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="date">Date</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="grid two">
              <div className="field">
                <label htmlFor="status">Attendance Status</label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Late">Late</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="remarks">Remarks</label>
                <input
                  id="remarks"
                  name="remarks"
                  type="text"
                  placeholder="Optional note"
                  value={formData.remarks}
                  onChange={handleChange}
                />
              </div>
            </div>

            {error && <p className="error-text" role="alert">{error}</p>}

            <button type="submit" className="primary-btn">
              Add Student
            </button>
          </fieldset>
        </form>

        <div className="stats">
          <div className="stat-card">
            <span>Total</span>
            <strong>{totalCount}</strong>
          </div>
          <div className="stat-card present-card">
            <span>Present</span>
            <strong>{presentCount}</strong>
          </div>
          <div className="stat-card absent-card">
            <span>Absent</span>
            <strong>{absentCount}</strong>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Roll</th>
                <th>Class</th>
                <th>Section</th>
                <th>Date</th>
                <th>Status</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {students.length > 0 ? (
                students.map((student, index) => (
                  <tr key={index}>
                    <td>{student.name}</td>
                    <td>{student.roll}</td>
                    <td>{student.className}</td>
                    <td>{student.section}</td>
                    <td>{student.date}</td>
                    <td>
                      <span
                        className={`badge ${
                          student.status === "Present"
                            ? "badge-present"
                            : student.status === "Absent"
                            ? "badge-absent"
                            : "badge-late"
                        }`}
                      >
                        {student.status}
                      </span>
                    </td>
                    <td>{student.remarks || "-"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="empty-state">
                    No attendance records added yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;