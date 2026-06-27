import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Attendance() {
  const [attendance, setAttendance] =
    useState([]);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    const res =
      await API.get("/attendance");

    setAttendance(res.data);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="content">

        <h1>Attendance</h1>

        <div className="table-container">

          <table className="table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {attendance.map((a) => (
                <tr key={a.id}>
                  <td>{a.name}</td>

                  <td>
                    {new Date(a.attendance_date).toISOString().split("T")[0]}
                  </td>

                  <td>
                    {a.status}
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

export default Attendance;