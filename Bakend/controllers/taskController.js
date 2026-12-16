const Task = require("../models/Task");
const User = require("../models/User");


// ======================================================
// CREATE TASK
// ======================================================

const createTask = async (req, res) => {

    try {

        const {
            title,
            description,
            priority,
            deadline,
            assignedTo,
            assignedToEmail
        } = req.body;


        const assignedBy = req.user.userId;


        if (
            !title ||
            !description ||
            !priority ||
            !deadline
        ) {

            return res.status(400).json({
                message: "All fields are required"
            });

        }


        // Employee can be selected using either
        // employee ID OR employee email

        let employee;


        if (assignedToEmail) {

            employee = await User.findOne({
                email: assignedToEmail.toLowerCase(),
                role: "Employee"
            });

        } else if (assignedTo) {

            employee = await User.findOne({
                _id: assignedTo,
                role: "Employee"
            });

        }


        if (!employee) {

            return res.status(404).json({
                message: "Employee not found"
            });

        }


        const task = await Task.create({

            title,

            description,

            priority,

            deadline,

            assignedTo: employee._id,

            assignedBy

        });


        const populatedTask =
            await Task.findById(task._id)

                .populate(
                    "assignedTo",
                    "name email role"
                )

                .populate(
                    "assignedBy",
                    "name email role"
                );


        return res.status(201).json({

            message:
                "Task created successfully",

            task: populatedTask

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });

    }

};


// ======================================================
// GET ALL TASKS - ADMIN
// ======================================================

const getAllTasks = async (req, res) => {

    try {

        const tasks =
            await Task.find()

                .populate(
                    "assignedTo",
                    "name email role"
                )

                .populate(
                    "assignedBy",
                    "name email role"
                )

                .sort({
                    createdAt: -1
                });


        return res.status(200).json({

            message:
                "Tasks fetched successfully",

            count: tasks.length,

            tasks

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });

    }

};


// ======================================================
// GET MY TASKS - EMPLOYEE
// ======================================================

const getMyTasks = async (req, res) => {

    try {

        const employeeId =
            req.user.userId;


        const { status } =
            req.query;


        let filter = {

            assignedTo: employeeId

        };


        if (status) {

            filter.status = status;

        }


        const tasks =
            await Task.find(filter)

                .populate(
                    "assignedTo",
                    "name email role"
                )

                .populate(
                    "assignedBy",
                    "name email role"
                )

                .sort({
                    deadline: 1
                });


        return res.status(200).json({

            message:
                "Tasks fetched successfully",

            count: tasks.length,

            tasks

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });

    }

};


// ======================================================
// GET TASK BY ID
// ======================================================

const getTaskById = async (req, res) => {

    try {

        const {
            id
        } = req.params;


        const task =
            await Task.findById(id)

                .populate(
                    "assignedTo",
                    "name email role"
                )

                .populate(
                    "assignedBy",
                    "name email role"
                );


        if (!task) {

            return res.status(404).json({

                message:
                    "Task not found"

            });

        }


        // Admin can see every task

        if (
            req.user.role === "Admin"
        ) {

            return res.status(200).json({

                message:
                    "Task fetched successfully",

                task

            });

        }


        // Employee can only see
        // their own task

        if (
            task.assignedTo._id.toString()
            !== req.user.userId
        ) {

            return res.status(403).json({

                message:
                    "Access Denied"

            });

        }


        return res.status(200).json({

            message:
                "Task fetched successfully",

            task

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });

    }

};


// ======================================================
// UPDATE TASK STATUS
// ======================================================

const updateTaskStatus = async (req, res) => {

    try {

        const {
            id
        } = req.params;


        const {
            status
        } = req.body;


        const allowedStatuses = [
            "Pending",
            "In Progress",
            "Completed"
        ];


        if (
            !allowedStatuses.includes(status)
        ) {

            return res.status(400).json({

                message:
                    "Invalid task status"

            });

        }


        const task =
            await Task.findById(id);


        if (!task) {

            return res.status(404).json({

                message:
                    "Task not found"

            });

        }


        // Only assigned employee
        // can update status

        if (
            task.assignedTo.toString()
            !== req.user.userId
        ) {

            return res.status(403).json({

                message:
                    "Access Denied"

            });

        }


        task.status = status;


        await task.save();


        const updatedTask =
            await Task.findById(task._id)

                .populate(
                    "assignedTo",
                    "name email role"
                )

                .populate(
                    "assignedBy",
                    "name email role"
                );


        return res.status(200).json({

            message:
                "Task status updated successfully",

            task: updatedTask

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });

    }

};


// ======================================================
// UPDATE TASK - ADMIN
// ======================================================

const updateTask = async (req, res) => {

    try {

        const {
            id
        } = req.params;


        const {
            title,
            description,
            priority,
            deadline,
            assignedTo,
            assignedToEmail
        } = req.body;


        const task =
            await Task.findById(id);


        if (!task) {

            return res.status(404).json({

                message:
                    "Task not found"

            });

        }


        const updateData = {};


        if (title) {

            updateData.title = title;

        }


        if (description) {

            updateData.description =
                description;

        }


        if (priority) {

            updateData.priority =
                priority;

        }


        if (deadline) {

            updateData.deadline =
                deadline;

        }


        // Change employee

        if (
            assignedToEmail ||
            assignedTo
        ) {

            let employee;


            if (assignedToEmail) {

                employee =
                    await User.findOne({

                        email:
                            assignedToEmail.toLowerCase(),

                        role: "Employee"

                    });

            } else {

                employee =
                    await User.findOne({

                        _id: assignedTo,

                        role: "Employee"

                    });

            }


            if (!employee) {

                return res.status(404).json({

                    message:
                        "Employee not found"

                });

            }


            updateData.assignedTo =
                employee._id;

        }


        const updatedTask =
            await Task.findByIdAndUpdate(

                id,

                updateData,

                {
                    new: true,
                    runValidators: true
                }

            )

                .populate(
                    "assignedTo",
                    "name email role"
                )

                .populate(
                    "assignedBy",
                    "name email role"
                );


        return res.status(200).json({

            message:
                "Task updated successfully",

            task: updatedTask

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });

    }

};


// ======================================================
// DELETE TASK
// ======================================================

const deleteTask = async (req, res) => {

    try {

        const {
            id
        } = req.params;


        const task =
            await Task.findById(id);


        if (!task) {

            return res.status(404).json({

                message:
                    "Task not found"

            });

        }


        await Task.findByIdAndDelete(id);


        return res.status(200).json({

            message:
                "Task deleted successfully"

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });

    }

};


module.exports = {

    createTask,

    getAllTasks,

    getMyTasks,

    getTaskById,

    updateTaskStatus,

    updateTask,

    deleteTask

};