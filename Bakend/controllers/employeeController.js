const User = require("../models/User");
const bcrypt = require("bcrypt");

const createEmployee = async (req, res) => {
    try{

        const { name, email, password } = req.body;

        if(!name || !email || !password){
            return res.status(400).json({
                message: "All fiels are required"
            })
        };

        const existingUser = await User.findOne({
            email
        });
        if(existingUser){
            return res.status(409).json({
                message: "Employee already exists"
            });
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        const employee = await User.create({
            name,
             email,
             password: hashedPassword,
             role: "Employee"
        });

        return res.status(201).json({
            message: "Employee created successfully",
            employee: {
                id: employee._id,
                name: employee.name,
                email: employee.email,
                role: employee.role
            }
        });


    }
    catch(error){
        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}


const getAllEmployees = async (req, res) => {
    try{

    const employees = await User.find({
        role: "Employee"
    }).select("-password");
    return res.status(200).json({
        message: "Employees fetched successfully",
        count: await employees.length,
        employees
    })
}
catch(error){
    console.error(error);

    return res.status(500).json({
        message: "Internal Server Error"
    });
}
};


const getEmployeeById = async (req, res) => {
    try{
        const { id } = req.params
        const employee = await User.findById(id).select("-password");

        if(!employee || employee.role !== "Employee"){
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        return res.status(200).json({
            message: "Employee fetched Successfully",
            employee
        })

    }
    catch (error){
        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

const updateEmployee = async (req, res) => {
    try{
    const { id } = req.params;
    const { name, email, password } = req.body;
const employee = await User.findById(id)
 if(!employee || employee.role !== "Employee"){
            return res.status(404).json({
                message: "Employee not found"
            });
        }
        let updateData = {
            name,
             email
        };

        if(password){
            updateData.password = await bcrypt.hash(password, 10);
        }

        const updatedEmployee = await User.findByIdAndUpdate(
            id, 
            updateData,
            {
                returnDocument: "after"
            }
        ).select("-password");

        return res.status(200).json({
            message: "Employee updated successfully",
            employee: updatedEmployee
        })
        
    }
    catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};


const deleteEmployee = async (req, res)=>{
     try{
    const { id } = req.params;
const employee = await User.findById(id)
 if(!employee || employee.role !== "Employee"){
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        await User.findByIdAndDelete(id);

        return res.status(200).json({
            message: "Employee deleted successfully"
        });

}
catch(error){
    console.error(error);

    return res.status(500).json({
        message: "Internal Server Error"
    });
}
}

module.exports = {
    createEmployee,
    getAllEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
}