const db = require("../config/db");

// Get Attendance
exports.getAttendance = (req, res) => {
  const sql = `
    SELECT
      attendance.id,
      employees.name,
      attendance.attendance_date,
      attendance.status
    FROM attendance
    JOIN employees
      ON attendance.employee_id = employees.id
  `;

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
};

// Add Attendance
exports.addAttendance = (req, res) => {
  const {
    employee_id,
    attendance_date,
    status
  } = req.body;

  const sql = `
    INSERT INTO attendance
    (employee_id, attendance_date, status)
    VALUES (?, ?, ?)
  `;

  db.query(
    sql,
    [employee_id, attendance_date, status],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Attendance Marked"
      });
    }
  );
};