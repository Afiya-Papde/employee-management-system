const express = require("express");

const router = express.Router();

const {
  getAttendance,
  addAttendance,
} = require("../controllers/attendanceController");

router.get("/", getAttendance);

router.post("/", addAttendance);
router.post("/", async (req, res) => {
  try {
    const {
      employee_id,
      attendance_date,
      status,
    } = req.body;

    await db.query(
      `INSERT INTO attendance
      (employee_id, attendance_date, status)
      VALUES (?, ?, ?)`,
      [
        employee_id,
        attendance_date,
        status,
      ]
    );

    res.json({
      message: "Attendance Added",
    });

  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
});

module.exports = router;