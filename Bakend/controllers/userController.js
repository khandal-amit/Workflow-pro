const User = require("../models/User");
const bcrypt = require("bcryptjs");


// ================= GET ALL EMPLOYEES =================

const getAllEmployees = async (req, res) => {

    try {

        const employees = await User.find(
            { role: "Employee" },
            "-password"
        ).sort({
            createdAt: -1
        });


        return res.status(200).json({
            message: "Employees fetched successfully",
            count: employees.length,
            employees
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};


// ================= GET SINGLE EMPLOYEE =================

const getEmployeeById = async (req, res) => {

    try {

        const employee =
            await User.findOne(
                {
                    _id: req.params.id,
                    role: "Employee"
                },
                "-password"
            );


        if (!employee) {

            return res.status(404).json({
                message: "Employee not found"
            });
        }


        return res.status(200).json({
            message: "Employee fetched successfully",
            employee
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};


// ================= CREATE EMPLOYEE =================

const createEmployee = async (req, res) => {

    try {

        const {
            name,
            email,
            password
        } = req.body;


        if (
            !name ||
            !email ||
            !password
        ) {

            return res.status(400).json({
                message: "Name, email and password are required"
            });
        }


        const existingUser =
            await User.findOne({
                email: email.toLowerCase()
            });


        if (existingUser) {

            return res.status(409).json({
                message: "Email already registered"
            });
        }


        const hashedPassword =
            await bcrypt.hash(
                password,
                10
            );


        const employee =
            await User.create({

                name,

                email: email.toLowerCase(),

                password: hashedPassword,

                role: "Employee"

            });


        const employeeResponse =
            employee.toObject();

        delete employeeResponse.password;


        return res.status(201).json({

            message:
                "Employee created successfully",

            employee: employeeResponse

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};


// ================= UPDATE EMPLOYEE =================

const updateEmployee = async (req, res) => {

    try {

        const {
            name,
            email,
            password
        } = req.body;


        const employee =
            await User.findOne({
                _id: req.params.id,
                role: "Employee"
            });


        if (!employee) {

            return res.status(404).json({
                message: "Employee not found"
            });
        }


        if (email) {

            const existingUser =
                await User.findOne({
                    email: email.toLowerCase(),
                    _id: {
                        $ne: employee._id
                    }
                });


            if (existingUser) {

                return res.status(409).json({
                    message: "Email already registered"
                });
            }


            employee.email =
                email.toLowerCase();
        }


        if (name) {

            employee.name = name;
        }


        if (password) {

            employee.password =
                await bcrypt.hash(
                    password,
                    10
                );
        }


        await employee.save();


        const employeeResponse =
            employee.toObject();

        delete employeeResponse.password;


        return res.status(200).json({

            message:
                "Employee updated successfully",

            employee: employeeResponse

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};


// ================= DELETE EMPLOYEE =================

const deleteEmployee = async (req, res) => {

    try {

        const employee =
            await User.findOne({
                _id: req.params.id,
                role: "Employee"
            });


        if (!employee) {

            return res.status(404).json({
                message: "Employee not found"
            });
        }


        await User.findByIdAndDelete(
            employee._id
        );


        return res.status(200).json({

            message:
                "Employee deleted successfully"

        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};


module.exports = {

    getAllEmployees,
    getEmployeeById,
    createEmployee,
    updateEmployee,
    deleteEmployee

};