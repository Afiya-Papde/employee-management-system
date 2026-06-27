const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/authMiddleware");
const multer = require("multer");
const db = require("../config/db");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() + "-" + file.originalname
    );
  },
});

const upload = multer({
  storage,
});

const {
  getEmployees,
  getEmployeeById,
  addEmployee,
  updateEmployee,
  deleteEmployee,
  exportExcel,
} = require("../controllers/employeeController");

console.log("EMPLOYEE ROUTES FILE LOADED");

router.get("/", getEmployees);
router.get("/hello", (req, res) => {
  res.send("AFIYA TEST 123");
});


// MUST COME BEFORE /:id
router.get("/export/excel", exportExcel);

router.get("/:id", getEmployeeById);

router.put("/:id",upload.single("photo"),
  updateEmployee
);

router.use(verifyToken);

router.delete("/:id", deleteEmployee);


router.post(
  "/",
  upload.single("photo"),
  (req, res) => {

    const {
      name,
      email,
      phone,
      department,
      designation,
      salary,
      joining_date,
    } = req.body;

    const photo = req.file
      ? req.file.filename
      : null;

    const sql = `
      INSERT INTO employees
      (
        name,
        email,
        phone,
        department,
        designation,
        salary,
        joining_date,
        photo
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        name,
        email,
        phone,
        department,
        designation,
        salary,
        joining_date,
        photo,
      ],
      (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({
          message:
            "Employee Added Successfully",
        });
      }
    );
  }
);

module.exports = router;