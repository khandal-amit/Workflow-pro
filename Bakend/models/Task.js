const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    title: {type: String,
        required: true,
        trim: true
     },

     description: {type: String,
        required: true,
        trim: true
     },

     priority: {type: String,
        enum: ["Low", "Medium", "High"],
        default: "Medium"
     },

     status: {type: String,
       enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
     },

     deadline: {type: Date,
        required: true
     },

     assignedTo: {type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
     },

     assignedBy: {type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
     }

    },
    
     {
        timestamps: true
     
     }

);

const Task = mongoose.model("Task", taskSchema);

module.exports = Task;
