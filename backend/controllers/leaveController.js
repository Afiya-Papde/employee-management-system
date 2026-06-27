const db = require("../config/db");

exports.applyLeave = (req, res) => {
  const {
    employee_id,
    leave_type,
    start_date,
    end_date,
    reason
  } = req.body;

  const sql =
    `INSERT INTO leaves
    (employee_id, leave_type, start_date, end_date, reason)
    VALUES (?, ?, ?, ?, ?)`;

  db.query(
    sql,
    [
      employee_id,
      leave_type,
      start_date,
      end_date,
      reason
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Leave Applied Successfully"
      });
    }
  );
};

exports.getLeaves = (req, res) => {

  const sql = `
    SELECT
      l.*,
      e.name
    FROM leaves l
    JOIN employees e
    ON l.employee_id = e.id
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};

exports.updateLeaveStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const sql =
    "UPDATE leaves SET status=? WHERE id=?";

  db.query(
    sql,
    [status, id],
    (err, result) => {
      if (err)
        return res.status(500).json(err);

      res.json({
        message: "Leave Updated"
      });
    }
  );
};