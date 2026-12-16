import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

import {
    Search,
    Plus,
    ClipboardList,
    Clock3,
    Activity,
    CheckCircle2,
    AlertTriangle,
    Edit3,
    Trash2,
    X,
    CalendarDays,
    User,
    Filter,
    RefreshCw
} from "lucide-react";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function Tasks() {

    const navigate = useNavigate();

    const [searchParams] =
        useSearchParams();


    const user =
        JSON.parse(
            localStorage.getItem("user")
        );


    const isAdmin =
        user?.role === "Admin";


    const [tasks, setTasks] =
        useState([]);

    const [employees, setEmployees] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [search, setSearch] =
        useState("");

    const [statusFilter, setStatusFilter] =
        useState(
            searchParams.get("status") || "All"
        );

    const [priorityFilter, setPriorityFilter] =
        useState("All");

    const [showModal, setShowModal] =
        useState(false);

    const [editingTask, setEditingTask] =
        useState(null);

    const [mobileOpen, setMobileOpen] =
        useState(false);


    const [form, setForm] = useState({

        title: "",
        description: "",
        priority: "Medium",
        deadline: "",
        assignedToEmail: ""

    });


    // ==================================================
    // FETCH TASKS
    // ==================================================

    const fetchTasks = async () => {

        try {

            setLoading(true);


            const endpoint =
                isAdmin
                    ? "/tasks"
                    : "/tasks/my-tasks";


            const response =
                await api.get(endpoint);


            setTasks(
                response.data.tasks || []
            );

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to load tasks"
            );

        } finally {

            setLoading(false);

        }

    };


    // ==================================================
    // FETCH EMPLOYEES
    // ==================================================

    const fetchEmployees = async () => {

        if (!isAdmin) {
            return;
        }


        try {

            const response =
                await api.get("/users");


            setEmployees(
                response.data.employees || []
            );

        } catch (error) {

            console.error(error);

        }

    };


    useEffect(() => {

        fetchTasks();

        fetchEmployees();

    }, [isAdmin]);


    // ==================================================
    // STATS
    // ==================================================

    const stats = useMemo(() => {

        return {

            total: tasks.length,

            pending:
                tasks.filter(
                    task =>
                        task.status === "Pending"
                ).length,

            inProgress:
                tasks.filter(
                    task =>
                        task.status === "In Progress"
                ).length,

            completed:
                tasks.filter(
                    task =>
                        task.status === "Completed"
                ).length,

            overdue:
                tasks.filter(
                    task =>
                        task.deadline &&
                        new Date(task.deadline) <
                        new Date() &&
                        task.status !== "Completed"
                ).length

        };

    }, [tasks]);


    // ==================================================
    // FILTER
    // ==================================================

    const filteredTasks =
        useMemo(() => {

            return tasks.filter(
                (task) => {

                    const searchValue =
                        search.toLowerCase();


                    const matchesSearch =
                        task.title
                            ?.toLowerCase()
                            .includes(searchValue) ||

                        task.description
                            ?.toLowerCase()
                            .includes(searchValue) ||

                        task.assignedTo?.name
                            ?.toLowerCase()
                            .includes(searchValue) ||

                        task.assignedTo?.email
                            ?.toLowerCase()
                            .includes(searchValue);


                    const matchesStatus =
                        statusFilter === "All" ||
                        task.status === statusFilter;


                    const matchesPriority =
                        priorityFilter === "All" ||
                        task.priority === priorityFilter;


                    return (
                        matchesSearch &&
                        matchesStatus &&
                        matchesPriority
                    );

                }
            );

        }, [
            tasks,
            search,
            statusFilter,
            priorityFilter
        ]);


    // ==================================================
    // FORM
    // ==================================================

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]:
                e.target.value

        });

    };


    // ==================================================
    // OPEN CREATE
    // ==================================================

    const openCreateModal = () => {

        setEditingTask(null);

        setForm({

            title: "",
            description: "",
            priority: "Medium",
            deadline: "",
            assignedToEmail: ""

        });

        setShowModal(true);

    };


    // ==================================================
    // OPEN EDIT
    // ==================================================

    const openEditModal = (task) => {

        setEditingTask(task);

        setForm({

            title: task.title || "",

            description:
                task.description || "",

            priority:
                task.priority || "Medium",

            deadline:
                task.deadline
                    ? new Date(task.deadline)
                        .toISOString()
                        .split("T")[0]
                    : "",

            assignedToEmail:
                task.assignedTo?.email || ""

        });

        setShowModal(true);

    };


    // ==================================================
    // CREATE / UPDATE
    // ==================================================

    const handleSubmit = async (e) => {

        e.preventDefault();


        try {


            if (editingTask) {

                await api.put(

                    `/tasks/${editingTask._id}`,

                    form

                );


                alert(
                    "Task updated successfully"
                );

            } else {

                await api.post(

                    "/tasks",

                    form

                );


                alert(
                    "Task created successfully"
                );

            }


            setShowModal(false);

            fetchTasks();

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );

        }

    };


    // ==================================================
    // DELETE
    // ==================================================

    const handleDelete = async (id) => {

        if (
            !window.confirm(
                "Delete this task?"
            )
        ) {

            return;

        }


        try {

            await api.delete(
                `/tasks/${id}`
            );


            setTasks(
                tasks.filter(
                    task =>
                        task._id !== id
                )
            );


        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to delete task"
            );

        }

    };


    // ==================================================
    // UPDATE STATUS
    // ==================================================

    const updateStatus = async (
        task,
        status
    ) => {

        try {

            const response =
                await api.patch(

                    `/tasks/${task._id}/status`,

                    {
                        status
                    }

                );


            setTasks(
                tasks.map(
                    item =>
                        item._id === task._id
                            ? response.data.task
                            : item
                )
            );


        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to update status"
            );

        }

    };


    // ==================================================
    // STYLES
    // ==================================================

    const statusStyle = (status) => {

        if (
            status === "Completed"
        ) {

            return "bg-emerald-50 text-emerald-700";

        }


        if (
            status === "In Progress"
        ) {

            return "bg-blue-50 text-blue-700";

        }


        return "bg-amber-50 text-amber-700";

    };


    const priorityStyle = (priority) => {

        if (
            priority === "High"
        ) {

            return "text-red-600";

        }


        if (
            priority === "Low"
        ) {

            return "text-slate-500";

        }


        return "text-purple-600";

    };


    const overdue = (task) => {

        return (
            task.deadline &&
            new Date(task.deadline) <
            new Date() &&
            task.status !== "Completed"
        );

    };


    return (

        <div className="min-h-screen bg-slate-100">


            {/* SIDEBAR */}

            <Sidebar
                role={user?.role}
                mobileOpen={mobileOpen}
                setMobileOpen={setMobileOpen}
            />


            <div className="lg:ml-72">


                {/* NAVBAR */}

                <Navbar
                    title="Tasks"
                    setMobileOpen={setMobileOpen}
                />


                <main className="p-5 lg:p-8">


                    {/* HEADER */}

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">


                        <div>

                            <p className="text-indigo-600 text-sm font-semibold">

                                TASK MANAGEMENT

                            </p>


                            <h1 className="text-3xl font-bold text-slate-900 mt-1">

                                {isAdmin
                                    ? "All Tasks"
                                    : "My Tasks"}

                            </h1>


                            <p className="text-slate-500 mt-1">

                                {isAdmin
                                    ? "Create, assign and manage team tasks."
                                    : "Track and update your assigned tasks."}

                            </p>

                        </div>


                        <div className="flex gap-3">


                            <button
                                onClick={fetchTasks}
                                className="h-11 w-11 bg-white border border-slate-200 rounded-xl flex items-center justify-center hover:bg-slate-50"
                            >

                                <RefreshCw
                                    size={19}
                                />

                            </button>


                            {isAdmin && (

                                <button
                                    onClick={openCreateModal}
                                    className="flex items-center gap-2 px-5 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700"
                                >

                                    <Plus size={19} />

                                    Create Task

                                </button>

                            )}

                        </div>

                    </div>


                    {/* STATS */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 mb-6">


                        <div className="bg-white border border-slate-200 rounded-2xl p-5">

                            <ClipboardList
                                className="text-indigo-600"
                                size={23}
                            />

                            <p className="text-sm text-slate-500 mt-4">

                                Total

                            </p>

                            <p className="text-3xl font-bold">

                                {stats.total}

                            </p>

                        </div>


                        <div className="bg-white border border-slate-200 rounded-2xl p-5">

                            <Clock3
                                className="text-amber-500"
                                size={23}
                            />

                            <p className="text-sm text-slate-500 mt-4">

                                Pending

                            </p>

                            <p className="text-3xl font-bold">

                                {stats.pending}

                            </p>

                        </div>


                        <div className="bg-white border border-slate-200 rounded-2xl p-5">

                            <Activity
                                className="text-blue-600"
                                size={23}
                            />

                            <p className="text-sm text-slate-500 mt-4">

                                In Progress

                            </p>

                            <p className="text-3xl font-bold">

                                {stats.inProgress}

                            </p>

                        </div>


                        <div className="bg-white border border-slate-200 rounded-2xl p-5">

                            <CheckCircle2
                                className="text-emerald-600"
                                size={23}
                            />

                            <p className="text-sm text-slate-500 mt-4">

                                Completed

                            </p>

                            <p className="text-3xl font-bold">

                                {stats.completed}

                            </p>

                        </div>


                        <div className="bg-white border border-slate-200 rounded-2xl p-5">

                            <AlertTriangle
                                className="text-red-600"
                                size={23}
                            />

                            <p className="text-sm text-slate-500 mt-4">

                                Overdue

                            </p>

                            <p className="text-3xl font-bold text-red-600">

                                {stats.overdue}

                            </p>

                        </div>


                    </div>


                    {/* FILTERS */}

                    <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6">


                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">


                            <div className="relative">

                                <Search
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />


                                <input
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(
                                            e.target.value
                                        )
                                    }
                                    placeholder="Search tasks..."
                                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500"
                                />

                            </div>


                            <select
                                value={statusFilter}
                                onChange={(e) =>
                                    setStatusFilter(
                                        e.target.value
                                    )
                                }
                                className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                            >

                                <option value="All">
                                    All Status
                                </option>

                                <option value="Pending">
                                    Pending
                                </option>

                                <option value="In Progress">
                                    In Progress
                                </option>

                                <option value="Completed">
                                    Completed
                                </option>

                            </select>


                            <select
                                value={priorityFilter}
                                onChange={(e) =>
                                    setPriorityFilter(
                                        e.target.value
                                    )
                                }
                                className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                            >

                                <option value="All">
                                    All Priority
                                </option>

                                <option value="High">
                                    High
                                </option>

                                <option value="Medium">
                                    Medium
                                </option>

                                <option value="Low">
                                    Low
                                </option>

                            </select>


                        </div>

                    </div>


                    {/* TASK TABLE */}

                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">


                        {loading ? (

                            <div className="p-12 text-center text-slate-500">

                                Loading tasks...

                            </div>

                        ) : filteredTasks.length === 0 ? (

                            <div className="p-14 text-center">

                                <ClipboardList
                                    size={45}
                                    className="mx-auto text-slate-300"
                                />

                                <h3 className="font-bold text-lg mt-4">

                                    No tasks found

                                </h3>

                                <p className="text-sm text-slate-500 mt-1">

                                    {isAdmin
                                        ? "Create a task to get started."
                                        : "You don't have any tasks matching this filter."}

                                </p>


                                {isAdmin && (

                                    <button
                                        onClick={
                                            openCreateModal
                                        }
                                        className="mt-5 px-5 py-3 bg-indigo-600 text-white rounded-xl font-semibold"
                                    >

                                        Create Task

                                    </button>

                                )}

                            </div>

                        ) : (

                            <div className="overflow-x-auto">

                                <table className="w-full">


                                    <thead className="bg-slate-50 border-b border-slate-200">

                                        <tr>

                                            <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">

                                                Task

                                            </th>


                                            {isAdmin && (

                                                <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">

                                                    Assigned To

                                                </th>

                                            )}


                                            <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">

                                                Priority

                                            </th>


                                            <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">

                                                Status

                                            </th>


                                            <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">

                                                Deadline

                                            </th>


                                            {isAdmin && (

                                                <th className="text-right px-6 py-4 text-xs font-semibold text-slate-500 uppercase">

                                                    Actions

                                                </th>

                                            )}

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {filteredTasks.map(
                                            (task) => (

                                                <tr
                                                    key={task._id}
                                                    className="border-b border-slate-100 hover:bg-slate-50"
                                                >


                                                    {/* TASK */}

                                                    <td className="px-6 py-5">

                                                        <button
                                                            onClick={() =>
                                                                navigate(
                                                                    `/tasks/${task._id}`
                                                                )
                                                            }
                                                            className="text-left"
                                                        >

                                                            <p className="font-semibold text-slate-900 hover:text-indigo-600">

                                                                {task.title}

                                                            </p>


                                                            <p className="text-xs text-slate-400 mt-1 max-w-xs truncate">

                                                                {task.description}

                                                            </p>

                                                        </button>

                                                    </td>


                                                    {/* EMPLOYEE */}

                                                    {isAdmin && (

                                                        <td className="px-6 py-5">

                                                            <div className="flex items-center gap-2">

                                                                <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold">

                                                                    {task.assignedTo?.name
                                                                        ?.charAt(0)
                                                                        ?.toUpperCase()}

                                                                </div>


                                                                <div>

                                                                    <p className="text-sm font-semibold">

                                                                        {task.assignedTo?.name ||
                                                                            "Unknown"}

                                                                    </p>

                                                                    <p className="text-xs text-slate-400">

                                                                        {task.assignedTo?.email}

                                                                    </p>

                                                                </div>

                                                            </div>

                                                        </td>

                                                    )}


                                                    {/* PRIORITY */}

                                                    <td className="px-6 py-5">

                                                        <span
                                                            className={`font-semibold text-sm ${priorityStyle(
                                                                task.priority
                                                            )}`}
                                                        >

                                                            {task.priority}

                                                        </span>

                                                    </td>


                                                    {/* STATUS */}

                                                    <td className="px-6 py-5">


                                                        {isAdmin ? (

                                                            <span
                                                                className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyle(
                                                                    task.status
                                                                )}`}
                                                            >

                                                                {task.status}

                                                            </span>

                                                        ) : (

                                                            <select
                                                                value={
                                                                    task.status
                                                                }
                                                                onChange={(e) =>
                                                                    updateStatus(
                                                                        task,
                                                                        e.target.value
                                                                    )
                                                                }
                                                                className={`px-3 py-2 rounded-lg text-xs font-semibold border-0 outline-none ${statusStyle(
                                                                    task.status
                                                                )}`}
                                                            >

                                                                <option value="Pending">
                                                                    Pending
                                                                </option>

                                                                <option value="In Progress">
                                                                    In Progress
                                                                </option>

                                                                <option value="Completed">
                                                                    Completed
                                                                </option>

                                                            </select>

                                                        )}

                                                    </td>


                                                    {/* DEADLINE */}

                                                    <td className="px-6 py-5">

                                                        <div className="flex items-center gap-2 text-sm text-slate-500">

                                                            <CalendarDays
                                                                size={15}
                                                            />

                                                            {task.deadline
                                                                ? new Date(
                                                                    task.deadline
                                                                ).toLocaleDateString()
                                                                : "-"
                                                            }

                                                        </div>


                                                        {overdue(task) && (

                                                            <p className="text-xs text-red-500 font-semibold mt-1">

                                                                Overdue

                                                            </p>

                                                        )}

                                                    </td>


                                                    {/* ACTIONS */}

                                                    {isAdmin && (

                                                        <td className="px-6 py-5">

                                                            <div className="flex justify-end gap-2">


                                                                <button
                                                                    onClick={() =>
                                                                        openEditModal(
                                                                            task
                                                                        )
                                                                    }
                                                                    className="h-9 w-9 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-indigo-50 hover:text-indigo-600"
                                                                >

                                                                    <Edit3
                                                                        size={17}
                                                                    />

                                                                </button>


                                                                <button
                                                                    onClick={() =>
                                                                        handleDelete(
                                                                            task._id
                                                                        )
                                                                    }
                                                                    className="h-9 w-9 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-red-50 hover:text-red-600"
                                                                >

                                                                    <Trash2
                                                                        size={17}
                                                                    />

                                                                </button>

                                                            </div>

                                                        </td>

                                                    )}

                                                </tr>

                                            )
                                        )}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>

                </main>

            </div>


            {/* ================================================= */}
            {/* CREATE / EDIT MODAL */}
            {/* ================================================= */}

            {showModal && (

                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-5">


                    <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl max-h-[90vh] overflow-y-auto">


                        {/* HEADER */}

                        <div className="flex items-center justify-between p-6 border-b border-slate-200">


                            <div>

                                <h2 className="text-xl font-bold">

                                    {editingTask
                                        ? "Edit Task"
                                        : "Create New Task"}

                                </h2>


                                <p className="text-sm text-slate-500 mt-1">

                                    {editingTask
                                        ? "Update task details."
                                        : "Assign work to a team member."}

                                </p>

                            </div>


                            <button
                                onClick={() =>
                                    setShowModal(false)
                                }
                                className="h-9 w-9 rounded-lg hover:bg-slate-100 flex items-center justify-center"
                            >

                                <X size={19} />

                            </button>

                        </div>


                        {/* FORM */}

                        <form
                            onSubmit={handleSubmit}
                            className="p-6 space-y-5"
                        >


                            {/* TITLE */}

                            <div>

                                <label className="text-sm font-semibold">

                                    Task Title

                                </label>


                                <input
                                    type="text"
                                    name="title"
                                    value={form.title}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. Design Dashboard"
                                    className="w-full mt-2 px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500"
                                />

                            </div>


                            {/* DESCRIPTION */}

                            <div>

                                <label className="text-sm font-semibold">

                                    Description

                                </label>


                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handleChange}
                                    required
                                    rows="4"
                                    placeholder="Describe the task..."
                                    className="w-full mt-2 px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 resize-none"
                                />

                            </div>


                            {/* PRIORITY + DEADLINE */}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">


                                <div>

                                    <label className="text-sm font-semibold">

                                        Priority

                                    </label>


                                    <select
                                        name="priority"
                                        value={form.priority}
                                        onChange={handleChange}
                                        className="w-full mt-2 px-4 py-3 rounded-xl border border-slate-200 outline-none"
                                    >

                                        <option value="Low">
                                            Low
                                        </option>

                                        <option value="Medium">
                                            Medium
                                        </option>

                                        <option value="High">
                                            High
                                        </option>

                                    </select>

                                </div>


                                <div>

                                    <label className="text-sm font-semibold">

                                        Deadline

                                    </label>


                                    <input
                                        type="date"
                                        name="deadline"
                                        value={form.deadline}
                                        onChange={handleChange}
                                        required
                                        className="w-full mt-2 px-4 py-3 rounded-xl border border-slate-200 outline-none"
                                    />

                                </div>

                            </div>


                            {/* EMPLOYEE */}

                            <div>

                                <label className="text-sm font-semibold">

                                    Assign To Employee

                                </label>


                                <div className="relative mt-2">

                                    <User
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />


                                    <select
                                        name="assignedToEmail"
                                        value={
                                            form.assignedToEmail
                                        }
                                        onChange={handleChange}
                                        required
                                        className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500"
                                    >

                                        <option value="">
                                            Select employee
                                        </option>


                                        {employees.map(
                                            (employee) => (

                                                <option
                                                    key={
                                                        employee._id
                                                    }
                                                    value={
                                                        employee.email
                                                    }
                                                >

                                                    {employee.name}
                                                    {" — "}
                                                    {employee.email}

                                                </option>

                                            )
                                        )}

                                    </select>

                                </div>


                                {employees.length === 0 && (

                                    <p className="text-xs text-red-500 mt-2">

                                        No employees available.
                                        Create an employee first.

                                    </p>

                                )}

                            </div>


                            {/* BUTTONS */}

                            <div className="flex gap-3 pt-2">


                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowModal(false)
                                    }
                                    className="flex-1 py-3 rounded-xl border border-slate-200 font-semibold hover:bg-slate-50"
                                >

                                    Cancel

                                </button>


                                <button
                                    type="submit"
                                    className="flex-1 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
                                >

                                    {editingTask
                                        ? "Save Changes"
                                        : "Create Task"}

                                </button>

                            </div>


                        </form>

                    </div>

                </div>

            )}

        </div>

    );

}


export default Tasks;