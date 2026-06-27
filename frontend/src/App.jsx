import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import ApplyLeave from "./pages/ApplyLeave";
import MarkAttendance from "./pages/MarkAttendance";
import Payroll from "./pages/Payroll";
import AddPayroll from "./pages/AddPayroll";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/employees"
          element={<Employees />}
        />
      
        <Route
          path="/add-employee"
          element={<AddEmployee />}
        />
        <Route
          path="/edit-employee/:id"
          element={<EditEmployee />}
        />
        <Route
          path="/attendance"
          element={<Attendance />}
        />
        <Route
          path="/leaves"
          element={<Leave />}
        />
        
        <Route
        path="/apply-leave"
        element={<ApplyLeave />}
        />

        <Route
        path="/mark-attendance"
        element={<MarkAttendance />}
        />

        <Route 
        path="/payroll" 
        element={<Payroll />} 
        />

        <Route 
        path="/add-payroll" 
        element={<AddPayroll />} 
        />

        
        </Routes>
    </BrowserRouter>
  );
}

export default App;