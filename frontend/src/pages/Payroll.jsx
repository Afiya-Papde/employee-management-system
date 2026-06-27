import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Payroll() {
  const [payrolls, setPayrolls] = useState([]);

  useEffect(() => {
    fetchPayrolls();
  }, []);

  const fetchPayrolls = async () => {
    try {
      const res = await API.get("/payroll");
      setPayrolls(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deletePayroll = async (id) => {
    try {
      await API.delete(`/payroll/${id}`);

      alert("Payroll Deleted");

      fetchPayrolls();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="content">
        <h1>Payroll Management</h1>

        <Link
          to="/add-payroll"
          className="btn btn-primary mb-3"
        >
          Add Payroll
        </Link>

        <div className="table-container">
          <table className="table table-bordered table-hover">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Basic Salary</th>
                <th>Bonus</th>
                <th>Deductions</th>
                <th>Net Salary</th>
                <th>Pay Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {payrolls.map((payroll) => (
                <tr key={payroll.id}>
                  <td>{payroll.name}</td>

                  <td>₹{payroll.basic_salary}</td>

                  <td>₹{payroll.bonus}</td>

                  <td>₹{payroll.deductions}</td>

                  <td>₹{payroll.net_salary}</td>

                  <td>
                    {new Date(
                      payroll.pay_date
                    ).toLocaleDateString("en-IN")}
                  </td>

                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        deletePayroll(payroll.id)
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {payrolls.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center"
                  >
                    No Payroll Records Found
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

export default Payroll;