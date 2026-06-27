import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Dashboard() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    departments: 0,
    presentToday: 0,
    absentToday: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await API.get("/dashboard");
      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const chartData = [
  {
    name: "Present",
    value: stats.presentToday,
  },
  {
    name: "Absent",
    value: stats.absentToday,
  },
];

const COLORS = ["#22c55e", "#ef4444"];

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="content">
        <h1>HRMS Dashboard</h1>

        <div className="cards">

          <div className="dashboard-card">
            <h5>Total Employees</h5>
            <h2>{stats.totalEmployees}</h2>
          </div>

          <div className="dashboard-card">
            <h5>Departments</h5>
            <h2>{stats.departments}</h2>
          </div>

          <div className="dashboard-card">
            <h5>Present Today</h5>
            <h2>{stats.presentToday}</h2>
          </div>

          <div className="dashboard-card">
            <h5>Absent Today</h5>
            <h2>{stats.absentToday}</h2>
          </div>

        </div>

        <div className="welcome-box">
          <h3>Welcome Admin 👋</h3>
          <div className="welcome-box mt-4">
  <h3>Attendance Overview</h3>

  <div
    style={{
      width: "100%",
      height: "350px",
    }}
  >
    <ResponsiveContainer>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          outerRadius={120}
          dataKey="value"
          label
        >
          {chartData.map(
            (entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            )
          )}
        </Pie>

        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  </div>
</div>
          <p>
            Manage employees, attendance,
            payroll and reports from one place.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;