const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const isAdmin = require("../middleware/isAdmin");
const { getAdminDashboard, getEmployeeDashboard } = require("../controllers/dashboardControlletr");

router.get("/admin", auth, isAdmin, getAdminDashboard)
router.get("/employee", auth, getEmployeeDashboard)

module.exports = router;