const db = require("../config/db");

exports.getDashboardStats = async (req, res) => {
  try {
    const [employees] = await db.promise().query(
      "SELECT COUNT(*) AS total FROM employees"
    );

    const [departments] = await db.promise().query(
      "SELECT COUNT(DISTINCT department) AS total FROM employees"
    );

    const [present] = await db.promise().query(
      `SELECT COUNT(*) AS total
       FROM attendance
       WHERE attendance_date = CURDATE()
       AND status = 'Present'`
    );

    const [absent] = await db.promise().query(
      `SELECT COUNT(*) AS total
       FROM attendance
       WHERE attendance_date = CURDATE()
       AND status = 'Absent'`
    );

    res.json({
      totalEmployees: employees[0].total,
      departments: departments[0].total,
      presentToday: present[0].total,
      absentToday: absent[0].total,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
};