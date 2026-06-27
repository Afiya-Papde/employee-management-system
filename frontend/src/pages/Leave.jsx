import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Leave() {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const res = await API.get("/leaves");
      setLeaves(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/leaves/${id}`, { status });
      fetchLeaves();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="content">
        <h1>Leave Requests</h1>

        <div className="cards">
          <div className="dashboard-card">
            <h5>Total Requests</h5>
            <h2>{leaves.length}</h2>
          </div>

          <div className="dashboard-card">
            <h5>Pending</h5>
            <h2>
              {leaves.filter(
                (leave) => leave.status === "Pending"
              ).length}
            </h2>
          </div>

          <div className="dashboard-card">
            <h5>Approved</h5>
            <h2>
              {leaves.filter(
                (leave) => leave.status === "Approved"
              ).length}
            </h2>
          </div>

          <div className="dashboard-card">
            <h5>Rejected</h5>
            <h2>
              {leaves.filter(
                (leave) => leave.status === "Rejected"
              ).length}
            </h2>
          </div>
        </div>

        <div className="table-container mt-4">
          <table className="table table-bordered table-hover">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Leave Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {leaves.length > 0 ? (
                leaves.map((leave) => (
                  <tr key={leave.id}>
                    <td>{leave.name}</td>

                    <td>{leave.leave_type}</td>

                    <td>
                      {new Date(
                        leave.start_date
                      ).toLocaleDateString("en-IN")}
                    </td>

                    <td>
                      {new Date(
                        leave.end_date
                      ).toLocaleDateString("en-IN")}
                    </td>

                    <td>
                      <span
                        className={
                          leave.status === "Approved"
                            ? "badge bg-success"
                            : leave.status === "Rejected"
                            ? "badge bg-danger"
                            : "badge bg-warning text-dark"
                        }
                      >
                        {leave.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="btn btn-success btn-sm me-2"
                        onClick={() =>
                          updateStatus(
                            leave.id,
                            "Approved"
                          )
                        }
                      >
                        Approve
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          updateStatus(
                            leave.id,
                            "Rejected"
                          )
                        }
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center"
                  >
                    No Leave Requests Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Leave;