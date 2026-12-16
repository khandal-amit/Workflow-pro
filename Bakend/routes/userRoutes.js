const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");
const isAdmin = require("../middleware/isAdmin");

const {
    getAllEmployees,
    getEmployeeById,
    createEmployee,
    updateEmployee,
    deleteEmployee
} = require("../controllers/userController");


// Get all employees

router.get(
    "/",
    auth,
    isAdmin,
    getAllEmployees
);


// Get one employee

router.get(
    "/:id",
    auth,
    isAdmin,
    getEmployeeById
);


// Create employee

router.post(
    "/",
    auth,
    isAdmin,
    createEmployee
);


// Update employee

router.put(
    "/:id",
    auth,
    isAdmin,
    updateEmployee
);


// Delete employee

router.delete(
    "/:id",
    auth,
    isAdmin,
    deleteEmployee
);


module.exports = router;