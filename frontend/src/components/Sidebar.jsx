import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="sidebar">
      <h1 className="logo">HRMS</h1>

      <Link to="/dashboard" className="menu-item">
        <i className="bi bi-speedometer2 me-2"></i>
        Dashboard
        </Link>

        <Link to="/employees" className="menu-item">
        <i className="bi bi-people-fill me-2"></i>
        Employees
        </Link>

        <Link to="/add-employee" className="menu-item">
        <i className="bi bi-person-plus-fill me-2"></i>
        Add Employee
        </Link>

        <Link to="/attendance" className="menu-item">
        <i className="bi bi-calendar-check me-2"></i>
        Attendance
        </Link>

        <Link to="/leaves" className="menu-item">
        <i className="bi bi-file-earmark-text me-2"></i>
        Leaves
        </Link>

        <Link to="/apply-leave" className="menu-item">
        <i className="bi bi-pencil-square me-2"></i>
        Apply Leave
        </Link>

        <Link to="/mark-attendance" className="menu-item">
        <i className="bi bi-clipboard-check me-2"></i>
        Mark Attendance
        </Link>

        <Link to="/payroll" className="menu-item">
        <i className="bi bi-cash-stack me-2"></i>
        Payroll
        </Link>

      <button className="logout-btn" onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default Sidebar;