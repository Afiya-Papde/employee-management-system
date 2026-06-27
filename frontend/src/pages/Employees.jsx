import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function Employees() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
  const res = await API.get("/employees");

  console.log(res.data);

  setEmployees(res.data);
};

  const navigate = useNavigate();
    const handleEdit = (id) => {
    navigate(`/edit-employee/${id}`);
  };

  
  const [search, setSearch] = useState("");

  const deleteEmployee = async (id) => {
  try {
    await API.delete(`/employees/${id}`);

    alert("Employee Deleted");

    fetchEmployees();
  } catch (error) {
    console.log(error);
  }
};

const exportExcel = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      "http://localhost:5000/api/employees/export/excel",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const blob = await response.blob();

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "employees.xlsx";
    a.click();
  } catch (error) {
    console.log(error);
  }
};

  return (
  <div className="dashboard-layout">
  <Sidebar />

  <div className="content">
    <h1>Employees</h1>

    <div className="action-bar">
      <Link
        to="/add-employee"
        className="btn btn-primary"
      >
        Add Employee
      </Link>

      <button
        className="btn btn-success"
        onClick={exportExcel}
      >
        Export Excel
      </button>
    </div>

    <input
      type="text"
      className="search-box"
      placeholder="Search Employee..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    <div className="table-container">
  <table className="table table-bordered table-hover">
    <thead>
      <tr>
        <th>ID</th>
        <th>Photo</th>
        <th>Name</th>
        <th>Email</th>
        <th>Department</th>
        <th>Designation</th>
        <th>Actions</th>
      </tr>
    </thead>

    <tbody>

      {employees
        .filter((emp) =>
          emp.name
            .toLowerCase()
            .includes(search.toLowerCase())
        )
        .map((emp) => (
          <tr key={emp.id}>
          <td>{emp.id}</td>
            <td>
              {emp.photo ? (
                <img
                  src={`http://localhost:5000/uploads/${emp.photo}`}
                  alt="Employee"
                  width="50"
                  height="50"
                  style={{
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <div
                style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    backgroundColor: "#ddd",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "20px",
                }}
                >
                👤
                </div>
              )}
            </td>

            <td>{emp.name}</td>
            <td>{emp.email}</td>
            <td>{emp.department}</td>
            <td>{emp.designation}</td>
            

            <td>
              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => handleEdit(emp.id)}
              >
                Edit
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteEmployee(emp.id)}
              >
                Delete
              </button>

            </td>
          </tr>
        ))}
    </tbody>
  </table>
</div>
  </div>
</div>
  );
}

export default Employees;

