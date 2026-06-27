const express = require("express");
const router = express.Router();

const {
  applyLeave,
  getLeaves,
  updateLeaveStatus
} = require("../controllers/leaveController");

router.put("/:id", updateLeaveStatus);
router.post("/", applyLeave);
router.get("/", getLeaves);

router.post("/", async (req, res) => {
  try {
    const {
      employee_id,
      leave_type,
      start_date,
      end_date,
      reason
    } = req.body;

    await db.query(
      `INSERT INTO leaves
      (employee_id, leave_type, start_date, end_date, reason, status)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        employee_id,
        leave_type,
        start_date,
        end_date,
        reason,
        "Pending"
      ]
    );

    res.json({
      message: "Leave Applied Successfully"
    });

  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
});

module.exports = router;