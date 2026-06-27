const ExcelJS = require("exceljs");
const db = require("../config/db");

// Add Employee
exports.addEmployee = (req, res) => {
  const {
    name,
    email,
    phone,
    department,
    designation,
    salary,
    joining_date
  } = req.body;

  const sql = `
    INSERT INTO employees
    (name,email,phone,department,designation,salary,joining_date)
    VALUES (?,?,?,?,?,?,?)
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
      joining_date
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.status(201).json({
        message: "Employee Added Successfully"
      });
    }
  );
};

// Get All Employees
exports.getEmployees = (req, res) => {
  db.query(
    "SELECT * FROM employees ORDER BY id DESC",
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
};

// Get Employee By ID
exports.getEmployeeById = (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT * FROM employees WHERE id=?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "Employee Not Found"
        });
      }

      res.json(result[0]);
    }
  );
};

// Update Employee
exports.updateEmployee = (req, res) => {
  const { id } = req.params;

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

  let sql = `
    UPDATE employees
    SET
      name=?,
      email=?,
      phone=?,
      department=?,
      designation=?,
      salary=?,
      joining_date=?
  `;

  let values = [
    name,
    email,
    phone,
    department,
    designation,
    salary,
    joining_date,
  ];

  if (photo) {
    sql += `, photo=?`;
    values.push(photo);
  }

  sql += ` WHERE id=?`;
  values.push(id);

  db.query(sql, values, (err, result) => {
    if (err) {
      console.log("UPDATE ERROR:", err);
      return res.status(500).json(err);
    }

    res.json({
      message: "Employee Updated Successfully",
    });
  });
};
// Delete Employee
exports.deleteEmployee = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM employees WHERE id=?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Employee Deleted Successfully"
      });
    }
  );
};


exports.getEmployeeById = (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT * FROM employees WHERE id=?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "Employee not found",
        });
      }

      res.json(result[0]);
    }
  );
};


exports.exportExcel = async (req, res) => {
  try {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Employees");

    worksheet.columns = [
      { header: "ID", key: "id", width: 10 },
      { header: "Name", key: "name", width: 25 },
      { header: "Email", key: "email", width: 30 },
      { header: "Phone", key: "phone", width: 20 },
      { header: "Department", key: "department", width: 20 },
      { header: "Designation", key: "designation", width: 25 },
      { header: "Salary", key: "salary", width: 15 },
      { header: "Joining Date", key: "joining_date", width: 20 },
    ];

    db.query(
      "SELECT * FROM employees",
      async (err, employees) => {
        if (err) {
          console.log(err);
          return res.status(500).json(err);
        }

        employees.forEach((employee) => {
          worksheet.addRow(employee);
        });

        res.setHeader(
          "Content-Type",
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );

        res.setHeader(
          "Content-Disposition",
          "attachment; filename=employees.xlsx"
        );

        await workbook.xlsx.write(res);

        res.end();
      }
    );
  } catch (error) {
    console.log("EXPORT ERROR:", error);
    res.status(500).json({
      message: "Excel Export Failed",
    });
  }
};