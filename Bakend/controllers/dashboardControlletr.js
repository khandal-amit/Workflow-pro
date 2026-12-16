const Task = require("../models/Task");
const User = require("../models/User");

const getAdminDashboard = async(req, res) => {
    try{

 const totalEmployees = await User.countDocuments({
    role: "Employee"
 });

 const totalTasks = await Task.countDocuments();

 const pendingTasks = await Task.countDocuments({
    status: "Pending"
 })
 const inProgressTasks = await Task.countDocuments({
    status: "In Progress"
 });

 const completedTasks = await Task.countDocuments({
    status: "Completed"
 });

 return res.status(200).json({
    message: "Admin Dashboard fetched successfully",
    totalEmployees,
    totalTasks,
    pendingTasks,
    inProgressTasks,
    completedTasks
 });

    }
    catch(error){
        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });

    }
};

const getEmployeeDashboard = async(req, res) => {
    try{
    const employeeId = req.user.userId;

    const myTasks = await Task.countDocuments({
        assignedTo: employeeId
    });

    const pendingTasks = await Task.countDocuments({
        assignedTo: employeeId,
        status: "Pending"
    });

    const inProgressTasks = await Task.countDocuments({
        assignedTo: employeeId,
        status: "In Progress"
    });

    const completedTasks = await Task.countDocuments({
        assignedTo: employeeId,
        status: "Completed"
    });

    return res.status(200).json({
        message: "Employee Dashboard fetched successfully",
        myTasks,
        pendingTasks,
        inProgressTasks,
        completedTasks
    });
    }
    catch(error){
        console.error(error);

        return res.status(500).json({
            message: "Internal Servel Error"
        });
    }
};

module.exports = {
    getAdminDashboard,
    getEmployeeDashboard
};