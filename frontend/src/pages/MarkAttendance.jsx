import { useState, useEffect } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function MarkAttendance() {
  const [employees, setEmployees] = useState([]);

  const [attendance, setAttendance] = useState({
    employee_id: "",
    attendance_date: "",
    status: "Present",
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const res = await API.get("/employees");
    setEmployees(res.data);
  };

  const handleChange = (e) => {
    setAttendance({
      ...attendance,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post(
        "/attendance",
        attendance
      );

      alert("Attendance Marked");

      setAttendance({
        employee_id: "",
        attendance_date: "",
        status: "Present",
      });

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="content">
        <div className="form-card">

          <h1>Mark Attendance</h1>

          <form
            onSubmit={handleSubmit}
            className="employee-form"
          >
            <div className="form-grid">

              <select
                name="employee_id"
                value={attendance.employee_id}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select Employee
                </option>

                {employees.map((emp) => (
                  <option
                    key={emp.id}
                    value={emp.id}
                  >
                    {emp.name}
                  </option>
                ))}
              </select>

              <input
                type="date"
                name="attendance_date"
                value={attendance.attendance_date}
                onChange={handleChange}
                required
              />

              <select
                name="status"
                value={attendance.status}
                onChange={handleChange}
              >
                <option value="Present">
                  Present
                </option>

                <option value="Absent">
                  Absent
                </option>
              </select>

            </div>

            <button
              className="submit-btn"
              type="submit"
            >
              Mark Attendance
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default MarkAttendance;