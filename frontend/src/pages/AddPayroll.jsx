import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function AddPayroll() {
  const navigate = useNavigate();

  const [employees, setEmployees] =
    useState([]);

  const [form, setForm] = useState({
    employee_id: "",
    basic_salary: "",
    bonus: "",
    deductions: "",
    pay_date: "",
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res =
        await API.get("/employees");

      setEmployees(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/payroll", form);

      alert("Payroll Added Successfully");

      navigate("/payroll");
    } catch (error) {
      console.log(error);
    }
  };

  const netSalary =
    Number(form.basic_salary || 0) +
    Number(form.bonus || 0) -
    Number(form.deductions || 0);

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="content">
        <div className="form-card">
          <h1>Add Payroll</h1>

          <form
            onSubmit={handleSubmit}
            className="employee-form"
          >
            <div className="form-grid">

              <select
                name="employee_id"
                className="form-control"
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
                type="number"
                name="basic_salary"
                placeholder="Basic Salary"
                onChange={handleChange}
                required
              />

              <input
                type="number"
                name="bonus"
                placeholder="Bonus"
                onChange={handleChange}
              />

              <input
                type="number"
                name="deductions"
                placeholder="Deductions"
                onChange={handleChange}
              />

              <input
                type="date"
                name="pay_date"
                onChange={handleChange}
                required
              />
            </div>

            <h4 className="mt-3">
              Net Salary: ₹{netSalary}
            </h4>

            <button
              type="submit"
              className="submit-btn"
            >
              Save Payroll
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddPayroll;