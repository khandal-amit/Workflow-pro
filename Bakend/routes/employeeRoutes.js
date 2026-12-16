const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const isAdmin = require("../middleware/isAdmin");

const { createEmployee } = require("../controllers/employeeController");
const { getAllEmployees, getEmployeeById, updateEmployee, deleteEmployee } = require("../controllers/employeeController");


router.post("/", auth, isAdmin, createEmployee);
router.get("/", auth, isAdmin, getAllEmployees);
router.get("/:id", auth, isAdmin, getEmployeeById);
router.put("/:id", auth, isAdmin, updateEmployee);
router.delete("/:id", auth, isAdmin, deleteEmployee);



module.exports = router;