import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function AddEmployee() {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    joining_date: "",
  });

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const [photo, setPhoto] =
  useState(null);

  const handleSubmit = async (e) => {
  e.preventDefault();

  const formData =
    new FormData();

  Object.keys(employee).forEach((key) => {
    formData.append(
      key,
      employee[key]
    );
  });

  formData.append(
    "photo",
    photo
  );

  try {
  const res = await API.post(
    "/employees",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  console.log(res.data);
  alert("Employee Added Successfully");

  navigate("/employees");
} catch (error) {
  console.log(error);
  console.log(error.response?.data);

  alert("Add Employee Failed");
}

  alert(
    "Employee Added Successfully"
  );

  navigate("/employees");
};

  return (
  <div className="dashboard-layout">
    <Sidebar />

    <div className="content">
      <div className="form-card">
        <h1>Add Employee</h1>

        <form
          onSubmit={handleSubmit}
          className="employee-form"
        >
          <div className="form-grid">

            <input
              type="text"
              name="name"
              placeholder="Employee Name"
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone"
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="department"
              placeholder="Department"
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="designation"
              placeholder="Designation"
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="salary"
              placeholder="Salary"
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="joining_date"
              onChange={handleChange}
              required
            />

            <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                    setPhoto(e.target.files[0])
                }
                />

          </div>

          <button
            type="submit"
            className="submit-btn"
          >
            Add Employee
          </button>
        </form>
      </div>
    </div>
  </div>
);
}
export default AddEmployee;