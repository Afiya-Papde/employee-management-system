const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get All Payroll Records
router.get("/", (req, res) => {
  const sql = `
    SELECT
      payroll.*,
      employees.name
    FROM payroll
    JOIN employees
      ON payroll.employee_id = employees.id
    ORDER BY payroll.id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json(result);
  });
});

// Add Payroll
router.post("/", (req, res) => {
  const {
    employee_id,
    basic_salary,
    bonus,
    deductions,
    pay_date,
  } = req.body;

  const net_salary =
    Number(basic_salary) +
    Number(bonus) -
    Number(deductions);

  const sql = `
    INSERT INTO payroll
    (
      employee_id,
      basic_salary,
      bonus,
      deductions,
      net_salary,
      pay_date
    )
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      employee_id,
      basic_salary,
      bonus,
      deductions,
      net_salary,
      pay_date,
    ],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        message: "Payroll Added Successfully",
      });
    }
  );
});

// Delete Payroll
router.delete("/:id", (req, res) => {
  const sql =
    "DELETE FROM payroll WHERE id = ?";

  db.query(
    sql,
    [req.params.id],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        message: "Payroll Deleted",
      });
    }
  );
});

module.exports = router;