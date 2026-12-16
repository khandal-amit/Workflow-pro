import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    ClipboardList,
    Clock3,
    CheckCircle2,
    AlertTriangle,
    ArrowRight,
    CalendarDays,
    Activity,
    Target,
    TrendingUp
} from "lucide-react";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function EmployeeDashboard() {

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const [tasks, setTasks] = useState([]);

    const [loading, setLoading] = useState(true);

    const [mobileOpen, setMobileOpen] = useState(false);


    const fetchTasks = async () => {

        try {

            setLoading(true);

            const response =
                await api.get("/tasks/my-tasks");

            setTasks(
                response.data.tasks || []
            );

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }
    };


    useEffect(() => {

        fetchTasks();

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


    const upcomingTasks =
        [...tasks]
            .filter(
                (task) =>
                    task.status !== "Completed"
            )
            .sort(
                (a, b) =>
                    new Date(a.deadline) -
                    new Date(b.deadline)
            )
            .slice(0, 4);


    const recentTasks =
        [...tasks]
            .sort(
                (a, b) =>
                    new Date(b.updatedAt || b.createdAt) -
                    new Date(a.updatedAt || a.createdAt)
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
                role="Employee"
                mobileOpen={mobileOpen}
                setMobileOpen={setMobileOpen}
            />


            <div className="lg:ml-72">

                <Navbar
                    title="Employee Dashboard"
                    setMobileOpen={setMobileOpen}
                />


                <main className="p-5 lg:p-8">


                    {/* ================= HEADER ================= */}

                    <div className="mb-8">

                        <p className="text-indigo-600 text-sm font-semibold">
                            MY WORKSPACE
                        </p>

                        <h1 className="text-3xl font-bold text-slate-900 mt-1">
                            Welcome back, {user?.name || "Employee"} 👋
                        </h1>

                        <p className="text-slate-500 mt-1">
                            Here's your current work progress.
                        </p>

                    </div>


                    {/* ================= STATS ================= */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 mb-6">


                        {/* Total */}

                        <div className="bg-white border border-slate-200 rounded-2xl p-5">

                            <div className="h-11 w-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">

                                <ClipboardList size={22} />

                            </div>

                            <p className="text-sm text-slate-500 mt-5">
                                My Tasks
                            </p>

                            <h2 className="text-3xl font-bold mt-1">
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


                        {/* Overdue */}

                        <div className="bg-white border border-slate-200 rounded-2xl p-5">

                            <div className="h-11 w-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">

                                <AlertTriangle size={22} />

                            </div>

                            <p className="text-sm text-slate-500 mt-5">
                                Overdue
                            </p>

                            <h2 className="text-3xl font-bold text-red-600 mt-1">
                                {stats.overdue}
                            </h2>

                        </div>

                    </div>


                    {/* ================= PROGRESS + UPCOMING ================= */}

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">


                        {/* PROGRESS */}

                        <div className="bg-white border border-slate-200 rounded-2xl p-6">

                            <div className="flex items-center gap-3">

                                <div className="h-11 w-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">

                                    <Target size={22} />

                                </div>

                                <div>

                                    <h2 className="font-bold">
                                        My Progress
                                    </h2>

                                    <p className="text-xs text-slate-500">
                                        Overall completion
                                    </p>

                                </div>

                            </div>


                            <div className="flex justify-center mt-8">

                                <div className="relative h-40 w-40 rounded-full bg-slate-100 flex items-center justify-center">

                                    <div
                                        className="absolute inset-2 rounded-full"
                                        style={{
                                            background: `conic-gradient(#4f46e5 ${completionRate}%, #e2e8f0 ${completionRate}% 100%)`
                                        }}
                                    />

                                    <div className="relative h-28 w-28 bg-white rounded-full flex flex-col items-center justify-center">

                                        <span className="text-3xl font-bold">
                                            {completionRate}%
                                        </span>

                                        <span className="text-xs text-slate-500">
                                            Completed
                                        </span>

                                    </div>

                                </div>

                            </div>


                            <div className="grid grid-cols-2 gap-3 mt-7">

                                <div className="bg-slate-50 rounded-xl p-4">

                                    <p className="text-xs text-slate-500">
                                        Completed
                                    </p>

                                    <p className="text-xl font-bold text-emerald-600 mt-1">
                                        {stats.completed}
                                    </p>

                                </div>


                                <div className="bg-slate-50 rounded-xl p-4">

                                    <p className="text-xs text-slate-500">
                                        Remaining
                                    </p>

                                    <p className="text-xl font-bold mt-1">
                                        {stats.total -
                                            stats.completed}
                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* UPCOMING DEADLINES */}

                        <div className="xl:col-span-2 bg-white border border-slate-200 rounded-2xl p-6">

                            <div className="flex items-center justify-between">

                                <div>

                                    <h2 className="text-lg font-bold">
                                        Upcoming Deadlines
                                    </h2>

                                    <p className="text-sm text-slate-500 mt-1">
                                        Tasks that need your attention
                                    </p>

                                </div>


                                <CalendarDays
                                    size={23}
                                    className="text-indigo-600"
                                />

                            </div>


                            {upcomingTasks.length === 0 ? (

                                <div className="py-12 text-center">

                                    <CheckCircle2
                                        size={40}
                                        className="mx-auto text-emerald-500"
                                    />

                                    <p className="font-semibold mt-3">
                                        You're all caught up!
                                    </p>

                                    <p className="text-sm text-slate-500 mt-1">
                                        No upcoming tasks.
                                    </p>

                                </div>

                            ) : (

                                <div className="space-y-3 mt-6">

                                    {upcomingTasks.map(
                                        (task) => (

                                            <div
                                                key={task._id}
                                                onClick={() =>
                                                    navigate(
                                                        `/tasks/${task._id}`
                                                    )
                                                }
                                                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition"
                                            >

                                                <div className="min-w-0">

                                                    <div className="flex items-center gap-2">

                                                        <h3 className="font-semibold truncate">
                                                            {task.title}
                                                        </h3>

                                                        {isOverdue(task) && (

                                                            <span className="text-xs px-2 py-1 rounded-full bg-red-50 text-red-600 font-semibold">
                                                                Overdue
                                                            </span>

                                                        )}

                                                    </div>

                                                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-2">

                                                        <CalendarDays size={14} />

                                                        {task.deadline
                                                            ? new Date(
                                                                task.deadline
                                                            ).toLocaleDateString()
                                                            : "-"
                                                        }

                                                    </div>

                                                </div>


                                                <span
                                                    className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusStyle(task.status)}`}
                                                >
                                                    {task.status}
                                                </span>

                                            </div>

                                        )
                                    )}

                                </div>

                            )}


                            <button
                                onClick={() =>
                                    navigate("/tasks")
                                }
                                className="mt-5 flex items-center gap-2 text-indigo-600 font-semibold text-sm"
                            >

                                View all tasks

                                <ArrowRight size={16} />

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
                                    Your latest assigned work
                                </p>

                            </div>


                            <TrendingUp
                                size={22}
                                className="text-indigo-600"
                            />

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

                                <p className="font-semibold mt-3">
                                    No tasks assigned yet
                                </p>

                                <p className="text-sm text-slate-500 mt-1">
                                    Your assigned tasks will appear here.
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

                                        {recentTasks.map(
                                            (task) => (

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

                                                        <p className="font-semibold">
                                                            {task.title}
                                                        </p>

                                                        <p className="text-xs text-slate-400 mt-1 max-w-sm truncate">
                                                            {task.description}
                                                        </p>

                                                    </td>


                                                    <td className="px-6 py-4">

                                                        <span
                                                            className={`font-semibold text-sm ${getPriorityStyle(task.priority)}`}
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

                                                    </td>

                                                </tr>

                                            )
                                        )}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>


                    {/* ================= QUICK ACTION ================= */}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">


                        <button
                            onClick={() =>
                                navigate("/tasks")
                            }
                            className="text-left bg-indigo-600 text-white rounded-2xl p-6 hover:bg-indigo-700 transition"
                        >

                            <ClipboardList size={27} />

                            <h3 className="text-lg font-bold mt-5">
                                View My Tasks
                            </h3>

                            <p className="text-indigo-100 text-sm mt-1">
                                Open your complete task list and update progress.
                            </p>

                        </button>


                        <button
                            onClick={() =>
                                navigate("/tasks?status=In%20Progress")
                            }
                            className="text-left bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition"
                        >

                            <Activity
                                size={27}
                                className="text-indigo-600"
                            />

                            <h3 className="text-lg font-bold mt-5">
                                Continue Working
                            </h3>

                            <p className="text-slate-500 text-sm mt-1">
                                Quickly open tasks currently in progress.
                            </p>

                        </button>

                    </div>

                </main>

            </div>

        </div>
    );
}


export default EmployeeDashboard;