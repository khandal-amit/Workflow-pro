import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    ClipboardList,
    Clock3,
    CheckCircle2,
    AlertTriangle,
    Users,
    Plus,
    ArrowRight,
    Activity,
    CalendarDays
} from "lucide-react";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function AdminDashboard() {

    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);
    const [employeeCount, setEmployeeCount] = useState(0);

    const [loading, setLoading] = useState(true);

    const [mobileOpen, setMobileOpen] = useState(false);


    const fetchDashboardData = async () => {

        try {

            setLoading(true);

            const [taskResponse, employeeResponse] =
                await Promise.all([
                    api.get("/tasks"),
                    api.get("/users")
                ]);


            setTasks(
                taskResponse.data.tasks || []
            );


            setEmployeeCount(
                employeeResponse.data.count ||
                employeeResponse.data.employees?.length ||
                0
            );

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }
    };


    useEffect(() => {

        fetchDashboardData();

    }, []);


    const stats = useMemo(() => {

        const pending =
            tasks.filter(
                (task) =>
                    task.status === "Pending"
            ).length;


        const inProgress =
            tasks.filter(
                (task) =>
                    task.status === "In Progress"
            ).length;


        const completed =
            tasks.filter(
                (task) =>
                    task.status === "Completed"
            ).length;


        const overdue =
            tasks.filter(
                (task) =>
                    task.deadline &&
                    new Date(task.deadline) < new Date() &&
                    task.status !== "Completed"
            ).length;


        return {
            total: tasks.length,
            pending,
            inProgress,
            completed,
            overdue
        };

    }, [tasks]);


    const completionRate =
        stats.total === 0
            ? 0
            : Math.round(
                (stats.completed /
                    stats.total) *
                100
            );


    const recentTasks =
        [...tasks]
            .sort(
                (a, b) =>
                    new Date(b.createdAt) -
                    new Date(a.createdAt)
            )
            .slice(0, 5);


    const getStatusStyle = (status) => {

        if (status === "Completed") {
            return "bg-emerald-50 text-emerald-700";
        }

        if (status === "In Progress") {
            return "bg-blue-50 text-blue-700";
        }

        return "bg-amber-50 text-amber-700";
    };


    const getPriorityStyle = (priority) => {

        if (priority === "High") {
            return "text-red-600";
        }

        if (priority === "Low") {
            return "text-slate-500";
        }

        return "text-purple-600";
    };


    const isOverdue = (task) => {

        return (
            task.deadline &&
            new Date(task.deadline) < new Date() &&
            task.status !== "Completed"
        );
    };


    return (

        <div className="min-h-screen bg-slate-100">

            <Sidebar
                role="Admin"
                mobileOpen={mobileOpen}
                setMobileOpen={setMobileOpen}
            />


            <div className="lg:ml-72">

                <Navbar
                    title="Admin Dashboard"
                    setMobileOpen={setMobileOpen}
                />


                <main className="p-5 lg:p-8">

                    {/* ================= HEADER ================= */}

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

                        <div>

                            <p className="text-indigo-600 text-sm font-semibold">
                                OVERVIEW
                            </p>

                            <h1 className="text-3xl font-bold text-slate-900 mt-1">
                                Good to see you, Admin 👋
                            </h1>

                            <p className="text-slate-500 mt-1">
                                Here's what's happening with your team.
                            </p>

                        </div>


                        <div className="flex gap-3">

                            <button
                                onClick={() =>
                                    navigate("/employees")
                                }
                                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold"
                            >

                                <Users size={18} />

                                Employees

                            </button>


                            <button
                                onClick={() =>
                                    navigate("/tasks")
                                }
                                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
                            >

                                <Plus size={18} />

                                Create Task

                            </button>

                        </div>

                    </div>


                    {/* ================= STATS ================= */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 mb-6">


                        {/* Total */}

                        <div className="bg-white border border-slate-200 rounded-2xl p-5">

                            <div className="flex items-center justify-between">

                                <div className="h-11 w-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">

                                    <ClipboardList size={22} />

                                </div>

                                <span className="text-xs font-semibold text-slate-400">
                                    ALL TASKS
                                </span>

                            </div>

                            <p className="text-sm text-slate-500 mt-5">
                                Total Tasks
                            </p>

                            <h2 className="text-3xl font-bold text-slate-900 mt-1">
                                {stats.total}
                            </h2>

                        </div>


                        {/* Pending */}

                        <div
                            onClick={() =>
                                navigate("/tasks?status=Pending")
                            }
                            className="bg-white border border-slate-200 rounded-2xl p-5 cursor-pointer hover:shadow-lg transition"
                        >

                            <div className="h-11 w-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">

                                <Clock3 size={22} />

                            </div>

                            <p className="text-sm text-slate-500 mt-5">
                                Pending
                            </p>

                            <h2 className="text-3xl font-bold mt-1">
                                {stats.pending}
                            </h2>

                        </div>


                        {/* In Progress */}

                        <div
                            onClick={() =>
                                navigate("/tasks?status=In%20Progress")
                            }
                            className="bg-white border border-slate-200 rounded-2xl p-5 cursor-pointer hover:shadow-lg transition"
                        >

                            <div className="h-11 w-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">

                                <Activity size={22} />

                            </div>

                            <p className="text-sm text-slate-500 mt-5">
                                In Progress
                            </p>

                            <h2 className="text-3xl font-bold mt-1">
                                {stats.inProgress}
                            </h2>

                        </div>


                        {/* Completed */}

                        <div
                            onClick={() =>
                                navigate("/tasks?status=Completed")
                            }
                            className="bg-white border border-slate-200 rounded-2xl p-5 cursor-pointer hover:shadow-lg transition"
                        >

                            <div className="h-11 w-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">

                                <CheckCircle2 size={22} />

                            </div>

                            <p className="text-sm text-slate-500 mt-5">
                                Completed
                            </p>

                            <h2 className="text-3xl font-bold mt-1">
                                {stats.completed}
                            </h2>

                        </div>


                        {/* Employees */}

                        <div
                            onClick={() =>
                                navigate("/employees")
                            }
                            className="bg-white border border-slate-200 rounded-2xl p-5 cursor-pointer hover:shadow-lg transition"
                        >

                            <div className="h-11 w-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">

                                <Users size={22} />

                            </div>

                            <p className="text-sm text-slate-500 mt-5">
                                Employees
                            </p>

                            <h2 className="text-3xl font-bold mt-1">
                                {employeeCount}
                            </h2>

                        </div>

                    </div>


                    {/* ================= MAIN GRID ================= */}

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">


                        {/* TASK DISTRIBUTION */}

                        <div className="xl:col-span-2 bg-white border border-slate-200 rounded-2xl p-6">

                            <div className="flex items-center justify-between">

                                <div>

                                    <h2 className="text-lg font-bold">
                                        Task Overview
                                    </h2>

                                    <p className="text-sm text-slate-500 mt-1">
                                        Current task distribution
                                    </p>

                                </div>

                                <ClipboardList
                                    className="text-indigo-600"
                                    size={22}
                                />

                            </div>


                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">


                                {/* Progress Circle */}

                                <div className="flex items-center justify-center">

                                    <div className="relative h-44 w-44 rounded-full bg-slate-100 flex items-center justify-center">

                                        <div
                                            className="absolute inset-3 rounded-full"
                                            style={{
                                                background: `conic-gradient(#4f46e5 ${completionRate}%, #e2e8f0 ${completionRate}% 100%)`
                                            }}
                                        />

                                        <div className="relative h-32 w-32 bg-white rounded-full flex flex-col items-center justify-center">

                                            <span className="text-3xl font-bold">
                                                {completionRate}%
                                            </span>

                                            <span className="text-xs text-slate-500">
                                                Completed
                                            </span>

                                        </div>

                                    </div>

                                </div>


                                {/* Bars */}

                                <div className="space-y-5">

                                    <div>

                                        <div className="flex justify-between text-sm mb-2">

                                            <span className="text-slate-600">
                                                Pending
                                            </span>

                                            <span className="font-semibold">
                                                {stats.pending}
                                            </span>

                                        </div>

                                        <div className="h-2 bg-slate-100 rounded-full">

                                            <div
                                                className="h-2 bg-amber-400 rounded-full"
                                                style={{
                                                    width: `${
                                                        stats.total
                                                            ? (stats.pending /
                                                                stats.total) *
                                                            100
                                                            : 0
                                                    }%`
                                                }}
                                            />

                                        </div>

                                    </div>


                                    <div>

                                        <div className="flex justify-between text-sm mb-2">

                                            <span className="text-slate-600">
                                                In Progress
                                            </span>

                                            <span className="font-semibold">
                                                {stats.inProgress}
                                            </span>

                                        </div>

                                        <div className="h-2 bg-slate-100 rounded-full">

                                            <div
                                                className="h-2 bg-blue-500 rounded-full"
                                                style={{
                                                    width: `${
                                                        stats.total
                                                            ? (stats.inProgress /
                                                                stats.total) *
                                                            100
                                                            : 0
                                                    }%`
                                                }}
                                            />

                                        </div>

                                    </div>


                                    <div>

                                        <div className="flex justify-between text-sm mb-2">

                                            <span className="text-slate-600">
                                                Completed
                                            </span>

                                            <span className="font-semibold">
                                                {stats.completed}
                                            </span>

                                        </div>

                                        <div className="h-2 bg-slate-100 rounded-full">

                                            <div
                                                className="h-2 bg-emerald-500 rounded-full"
                                                style={{
                                                    width: `${
                                                        stats.total
                                                            ? (stats.completed /
                                                                stats.total) *
                                                            100
                                                            : 0
                                                    }%`
                                                }}
                                            />

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* OVERDUE */}

                        <div className="bg-white border border-slate-200 rounded-2xl p-6">

                            <div className="flex items-center gap-3">

                                <div className="h-11 w-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">

                                    <AlertTriangle size={22} />

                                </div>

                                <div>

                                    <h2 className="font-bold">
                                        Attention Required
                                    </h2>

                                    <p className="text-xs text-slate-500">
                                        Tasks needing attention
                                    </p>

                                </div>

                            </div>


                            <div className="mt-7">

                                <p className="text-4xl font-bold text-red-600">
                                    {stats.overdue}
                                </p>

                                <p className="text-slate-500 mt-1">
                                    Overdue tasks
                                </p>

                            </div>


                            <div className="mt-7 p-4 rounded-xl bg-red-50">

                                <p className="text-sm text-red-700">
                                    Keep an eye on deadlines and make sure your team stays on track.
                                </p>

                            </div>


                            <button
                                onClick={() =>
                                    navigate("/tasks")
                                }
                                className="mt-5 w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 font-semibold"
                            >

                                View All Tasks

                                <ArrowRight size={17} />

                            </button>

                        </div>

                    </div>


                    {/* ================= RECENT TASKS ================= */}

                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">

                        <div className="p-6 flex items-center justify-between">

                            <div>

                                <h2 className="text-lg font-bold">
                                    Recent Tasks
                                </h2>

                                <p className="text-sm text-slate-500 mt-1">
                                    Latest activity across your team
                                </p>

                            </div>


                            <button
                                onClick={() =>
                                    navigate("/tasks")
                                }
                                className="text-sm text-indigo-600 font-semibold flex items-center gap-1"
                            >

                                View all

                                <ArrowRight size={16} />

                            </button>

                        </div>


                        {loading ? (

                            <div className="p-10 text-center text-slate-500">
                                Loading tasks...
                            </div>

                        ) : recentTasks.length === 0 ? (

                            <div className="p-12 text-center">

                                <ClipboardList
                                    size={40}
                                    className="mx-auto text-slate-300"
                                />

                                <p className="mt-3 font-semibold">
                                    No tasks yet
                                </p>

                                <p className="text-sm text-slate-500 mt-1">
                                    Create your first task to get started.
                                </p>

                            </div>

                        ) : (

                            <div className="overflow-x-auto">

                                <table className="w-full">

                                    <thead className="bg-slate-50 border-y border-slate-200">

                                        <tr>

                                            <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                                                Task
                                            </th>

                                            <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                                                Employee
                                            </th>

                                            <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                                                Priority
                                            </th>

                                            <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                                                Status
                                            </th>

                                            <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
                                                Deadline
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {recentTasks.map((task) => (

                                            <tr
                                                key={task._id}
                                                onClick={() =>
                                                    navigate(
                                                        `/tasks/${task._id}`
                                                    )
                                                }
                                                className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer"
                                            >

                                                <td className="px-6 py-4">

                                                    <p className="font-semibold text-slate-900">
                                                        {task.title}
                                                    </p>

                                                    <p className="text-xs text-slate-400 mt-1 max-w-xs truncate">
                                                        {task.description}
                                                    </p>

                                                </td>


                                                <td className="px-6 py-4">

                                                    <div className="flex items-center gap-2">

                                                        <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold">
                                                            {task.assignedTo?.name
                                                                ?.charAt(0)
                                                                ?.toUpperCase()}
                                                        </div>

                                                        <span className="text-sm font-medium">
                                                            {task.assignedTo?.name ||
                                                                "Unknown"}
                                                        </span>

                                                    </div>

                                                </td>


                                                <td className="px-6 py-4">

                                                    <span
                                                        className={`text-sm font-semibold ${getPriorityStyle(task.priority)}`}
                                                    >
                                                        {task.priority}
                                                    </span>

                                                </td>


                                                <td className="px-6 py-4">

                                                    <span
                                                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(task.status)}`}
                                                    >
                                                        {task.status}
                                                    </span>

                                                </td>


                                                <td className="px-6 py-4">

                                                    <div className="flex items-center gap-2 text-sm text-slate-500">

                                                        <CalendarDays size={15} />

                                                        {task.deadline
                                                            ? new Date(
                                                                task.deadline
                                                            ).toLocaleDateString()
                                                            : "-"
                                                        }

                                                    </div>

                                                    {isOverdue(task) && (

                                                        <p className="text-xs text-red-500 font-semibold mt-1">
                                                            Overdue
                                                        </p>

                                                    )}

                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>


                    {/* ================= QUICK ACTIONS ================= */}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">


                        <button
                            onClick={() =>
                                navigate("/tasks")
                            }
                            className="text-left bg-indigo-600 text-white rounded-2xl p-6 hover:bg-indigo-700 transition"
                        >

                            <ClipboardList size={26} />

                            <h3 className="font-bold text-lg mt-5">
                                Manage Tasks
                            </h3>

                            <p className="text-indigo-100 text-sm mt-1">
                                View, filter and manage all tasks.
                            </p>

                        </button>


                        <button
                            onClick={() =>
                                navigate("/employees")
                            }
                            className="text-left bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition"
                        >

                            <Users
                                size={26}
                                className="text-indigo-600"
                            />

                            <h3 className="font-bold text-lg mt-5">
                                Manage Employees
                            </h3>

                            <p className="text-slate-500 text-sm mt-1">
                                Add, edit and manage your team.
                            </p>

                        </button>


                        <button
                            onClick={() =>
                                navigate("/tasks")
                            }
                            className="text-left bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition"
                        >

                            <Activity
                                size={26}
                                className="text-indigo-600"
                            />

                            <h3 className="font-bold text-lg mt-5">
                                Team Activity
                            </h3>

                            <p className="text-slate-500 text-sm mt-1">
                                Track current task progress.
                            </p>

                        </button>

                    </div>

                </main>

            </div>

        </div>
    );
}


export default AdminDashboard;