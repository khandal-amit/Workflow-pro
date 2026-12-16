const express = require ("express");
const cors = require("cors");
const employeeRoutes = require("./routes/employeeRoutes");
const userRoutes = require("./routes/userRoutes");
const app = express();
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const dashboardRoutes = require("./routes/dashboardRoutes");
app.use(express.json());
app.use(cors());



app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/tasks",taskRoutes );
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/users", userRoutes);





module.exports = app;