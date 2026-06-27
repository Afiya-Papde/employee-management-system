import { useState, useEffect } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function ApplyLeave() {
  const [employees, setEmployees] = useState([]);

  const [leave, setLeave] = useState({
    employee_id: "",
    leave_type: "",
    start_date: "",
    end_date: "",
    reason: "",
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const res = await API.get("/employees");
    setEmployees(res.data);
  };

  const handleChange = (e) => {
    setLeave({
      ...leave,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/leaves", leave);

      alert("Leave Applied Successfully");

      setLeave({
        employee_id: "",
        leave_type: "",
        start_date: "",
        end_date: "",
        reason: "",
      });

    } catch (error) {
      console.log(error);
      alert("Failed");
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="content">
        <div className="form-card">
          <h1>Apply Leave</h1>

          <form
            onSubmit={handleSubmit}
            className="employee-form"
          >
            <div className="form-grid">

              <select
                name="employee_id"
                value={leave.employee_id}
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

              <select
                name="leave_type"
                value={leave.leave_type}
                onChange={handleChange}
                required
              >
                <option value="">
                  Leave Type
                </option>

                <option value="Sick Leave">
                  Sick Leave
                </option>

                <option value="Casual Leave">
                  Casual Leave
                </option>

                <option value="Annual Leave">
                  Annual Leave
                </option>
              </select>

              <input
                type="date"
                name="start_date"
                value={leave.start_date}
                onChange={handleChange}
                required
              />

              <input
                type="date"
                name="end_date"
                value={leave.end_date}
                onChange={handleChange}
                required
              />

              <textarea
                name="reason"
                placeholder="Reason"
                value={leave.reason}
                onChange={handleChange}
                rows="4"
              />
            </div>

            <button
              type="submit"
              className="submit-btn"
            >
              Apply Leave
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default ApplyLeave;