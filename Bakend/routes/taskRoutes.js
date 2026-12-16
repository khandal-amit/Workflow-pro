const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const isAdmin = require("../middleware/isAdmin");

const { createTask,
     getAllTasks,
      getMyTasks,
       getTaskById,
        updateTaskStatus,
         updateTask,
         deleteTask
         } = require("../controllers/taskController");

router.post("/", auth, isAdmin, createTask);
router.get("/", auth, isAdmin, getAllTasks);
router.get("/my-tasks", auth, getMyTasks);
router.get("/:id", auth, getTaskById);
router.put("/:id", auth, isAdmin, updateTask);
router.patch("/:id/status", auth, updateTaskStatus);
router.delete("/:id", auth, isAdmin, deleteTask);



module.exports = router;