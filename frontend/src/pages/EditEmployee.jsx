import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [photo, setPhoto] = useState(null);

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    joining_date: "",
  });

  useEffect(() => {
    fetchEmployee();
  }, []);

  const fetchEmployee = async () => {
  try {
    const res = await API.get(`/employees/${id}`);

    setEmployee({
      ...res.data,
      joining_date: res.data.joining_date
        ? res.data.joining_date.substring(0, 10)
        : "",
    });
  } catch (error) {
    console.log(error);
  }
};

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const formData = new FormData();

    Object.keys(employee).forEach((key) => {
      formData.append(key, employee[key]);
    });

    if (photo) {
      formData.append("photo", photo);
    }

    await API.put(
      `/employees/${id}`,
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    );

    alert("Employee Updated Successfully");

    navigate("/employees");
  } catch (error) {
    console.log(error);
    alert("Update Failed");
  }
};
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-content">
        <h1>Edit Employee</h1>

        <form
          onSubmit={handleSubmit}
          className="employee-form"
        >
          <input
            type="text"
            name="name"
            value={employee.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            value={employee.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            value={employee.phone}
            onChange={handleChange}
          />

          <input
            type="text"
            name="department"
            value={employee.department}
            onChange={handleChange}
          />

          <input
            type="text"
            name="designation"
            value={employee.designation}
            onChange={handleChange}
          />

          <input
            type="number"
            name="salary"
            value={employee.salary}
            onChange={handleChange}
          />

          <input
            type="date"
            name="joining_date"
            value={employee.joining_date}
            onChange={handleChange}
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
                setPhoto(e.target.files[0])
            }
           />

          <button type="submit">
            Update Employee
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditEmployee;