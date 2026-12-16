import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    ArrowLeft,
    CalendarDays,
    User,
    Mail,
    CheckCircle2,
    Clock3,
    AlertTriangle,
    ClipboardList,
    Activity
} from "lucide-react";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function TaskDetails() {

    const {
        id
    } = useParams();


    const navigate =
        useNavigate();


    const user =
        JSON.parse(
            localStorage.getItem("user")
        );


    const isAdmin =
        user?.role === "Admin";


    const [task, setTask] =
        useState(null);


    const [loading, setLoading] =
        useState(true);


    const [mobileOpen, setMobileOpen] =
        useState(false);


    const [updating, setUpdating] =
        useState(false);


    // ==================================================
    // FETCH TASK
    // ==================================================

    const fetchTask = async () => {

        try {

            setLoading(true);


            const response =
                await api.get(
                    `/tasks/${id}`
                );


            setTask(
                response.data.task
            );

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to load task"
            );


            navigate("/tasks");

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchTask();

    }, [id]);


    // ==================================================
    // UPDATE STATUS
    // ==================================================

    const updateStatus = async (
        status
    ) => {

        try {

            setUpdating(true);


            const response =
                await api.patch(

                    `/tasks/${id}/status`,

                    {
                        status
                    }

                );


            setTask(
                response.data.task
            );


        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to update status"
            );

        } finally {

            setUpdating(false);

        }

    };


    // ==================================================
    // HELPERS
    // ==================================================

    const statusStyle = (status) => {

        if (
            status === "Completed"
        ) {

            return "bg-emerald-50 text-emerald-700 border-emerald-200";

        }


        if (
            status === "In Progress"
        ) {

            return "bg-blue-50 text-blue-700 border-blue-200";

        }


        return "bg-amber-50 text-amber-700 border-amber-200";

    };


    const priorityStyle = (priority) => {

        if (
            priority === "High"
        ) {

            return "bg-red-50 text-red-700";

        }


        if (
            priority === "Low"
        ) {

            return "bg-slate-100 text-slate-600";

        }


        return "bg-purple-50 text-purple-700";

    };


    const isOverdue = task &&
        task.deadline &&
        new Date(task.deadline) <
        new Date() &&
        task.status !== "Completed";


    // ==================================================
    // LOADING
    // ==================================================

    if (loading) {

        return (

            <div className="min-h-screen bg-slate-100">

                <Sidebar
                    role={user?.role}
                    mobileOpen={mobileOpen}
                    setMobileOpen={setMobileOpen}
                />


                <div className="lg:ml-72">

                    <Navbar
                        title="Task Details"
                        setMobileOpen={setMobileOpen}
                    />


                    <div className="p-8 text-center text-slate-500">

                        Loading task...

                    </div>

                </div>

            </div>

        );

    }


    if (!task) {

        return null;

    }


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
                    title="Task Details"
                    setMobileOpen={setMobileOpen}
                />


                <main className="p-5 lg:p-8">


                    {/* BACK BUTTON */}

                    <button
                        onClick={() =>
                            navigate("/tasks")
                        }
                        className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-semibold mb-6"
                    >

                        <ArrowLeft size={18} />

                        Back to Tasks

                    </button>


                    {/* HEADER CARD */}

                    <div className="bg-white border border-slate-200 rounded-3xl p-6 lg:p-8 mb-6">


                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">


                            <div className="flex gap-4">


                                <div className="h-14 w-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">

                                    <ClipboardList
                                        size={28}
                                    />

                                </div>


                                <div>

                                    <div className="flex flex-wrap items-center gap-2">

                                        <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">

                                            {task.title}

                                        </h1>


                                        {isOverdue && (

                                            <span className="px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-semibold">

                                                Overdue

                                            </span>

                                        )}

                                    </div>


                                    <p className="text-slate-500 mt-2">

                                        Created{" "}
                                        {task.createdAt
                                            ? new Date(
                                                task.createdAt
                                            ).toLocaleDateString()
                                            : "-"
                                        }

                                    </p>

                                </div>

                            </div>


                            {/* STATUS */}

                            <div>

                                {isAdmin ? (

                                    <span
                                        className={`inline-flex px-4 py-2 rounded-full border text-sm font-semibold ${statusStyle(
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
                                        disabled={
                                            updating
                                        }
                                        onChange={(e) =>
                                            updateStatus(
                                                e.target.value
                                            )
                                        }
                                        className={`px-4 py-2 rounded-xl border text-sm font-semibold outline-none ${statusStyle(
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

                            </div>

                        </div>


                        {/* DESCRIPTION */}

                        <div className="mt-8">

                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">

                                Description

                            </p>


                            <p className="text-slate-700 leading-relaxed mt-2">

                                {task.description}

                            </p>

                        </div>

                    </div>


                    {/* INFORMATION GRID */}

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">


                        {/* TASK INFO */}

                        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6">


                            <h2 className="text-lg font-bold mb-6">

                                Task Information

                            </h2>


                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">


                                {/* PRIORITY */}

                                <div className="p-5 bg-slate-50 rounded-2xl">

                                    <div className="flex items-center gap-3">

                                        <AlertTriangle
                                            size={20}
                                            className="text-red-500"
                                        />

                                        <div>

                                            <p className="text-xs text-slate-400">
                                                Priority
                                            </p>

                                            <span
                                                className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-semibold ${priorityStyle(
                                                    task.priority
                                                )}`}
                                            >

                                                {task.priority}

                                            </span>

                                        </div>

                                    </div>

                                </div>


                                {/* DEADLINE */}

                                <div className="p-5 bg-slate-50 rounded-2xl">

                                    <div className="flex items-center gap-3">

                                        <CalendarDays
                                            size={20}
                                            className="text-indigo-600"
                                        />

                                        <div>

                                            <p className="text-xs text-slate-400">
                                                Deadline
                                            </p>

                                            <p className="font-semibold mt-1">

                                                {task.deadline
                                                    ? new Date(
                                                        task.deadline
                                                    ).toLocaleDateString()
                                                    : "-"
                                                }

                                            </p>

                                        </div>

                                    </div>

                                </div>


                                {/* STATUS */}

                                <div className="p-5 bg-slate-50 rounded-2xl">

                                    <div className="flex items-center gap-3">

                                        {task.status === "Completed" ? (

                                            <CheckCircle2
                                                size={20}
                                                className="text-emerald-600"
                                            />

                                        ) : task.status === "In Progress" ? (

                                            <Activity
                                                size={20}
                                                className="text-blue-600"
                                            />

                                        ) : (

                                            <Clock3
                                                size={20}
                                                className="text-amber-600"
                                            />

                                        )}


                                        <div>

                                            <p className="text-xs text-slate-400">
                                                Current Status
                                            </p>

                                            <p className="font-semibold mt-1">

                                                {task.status}

                                            </p>

                                        </div>

                                    </div>

                                </div>


                                {/* CREATED */}

                                <div className="p-5 bg-slate-50 rounded-2xl">

                                    <div className="flex items-center gap-3">

                                        <CalendarDays
                                            size={20}
                                            className="text-purple-600"
                                        />

                                        <div>

                                            <p className="text-xs text-slate-400">
                                                Created On
                                            </p>

                                            <p className="font-semibold mt-1">

                                                {task.createdAt
                                                    ? new Date(
                                                        task.createdAt
                                                    ).toLocaleDateString()
                                                    : "-"
                                                }

                                            </p>

                                        </div>

                                    </div>

                                </div>

                            </div>


                            {/* EMPLOYEE STATUS BUTTONS */}

                            {!isAdmin && (

                                <div className="mt-8 pt-6 border-t border-slate-200">

                                    <p className="text-sm font-semibold mb-3">

                                        Update Task Status

                                    </p>


                                    <div className="flex flex-wrap gap-3">


                                        <button
                                            disabled={
                                                updating
                                            }
                                            onClick={() =>
                                                updateStatus(
                                                    "Pending"
                                                )
                                            }
                                            className="px-4 py-2 rounded-xl bg-amber-50 text-amber-700 font-semibold text-sm hover:bg-amber-100 disabled:opacity-50"
                                        >

                                            Pending

                                        </button>


                                        <button
                                            disabled={
                                                updating
                                            }
                                            onClick={() =>
                                                updateStatus(
                                                    "In Progress"
                                                )
                                            }
                                            className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 font-semibold text-sm hover:bg-blue-100 disabled:opacity-50"
                                        >

                                            In Progress

                                        </button>


                                        <button
                                            disabled={
                                                updating
                                            }
                                            onClick={() =>
                                                updateStatus(
                                                    "Completed"
                                                )
                                            }
                                            className="px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 font-semibold text-sm hover:bg-emerald-100 disabled:opacity-50"
                                        >

                                            Completed

                                        </button>

                                    </div>

                                </div>

                            )}

                        </div>


                        {/* PEOPLE */}

                        <div className="bg-white border border-slate-200 rounded-3xl p-6">


                            <h2 className="text-lg font-bold mb-6">

                                People

                            </h2>


                            {/* ASSIGNED TO */}

                            <div className="p-4 bg-slate-50 rounded-2xl">

                                <p className="text-xs text-slate-400 uppercase font-semibold">

                                    Assigned To

                                </p>


                                <div className="flex items-center gap-3 mt-4">

                                    <div className="h-11 w-11 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">

                                        {task.assignedTo?.name
                                            ?.charAt(0)
                                            ?.toUpperCase()}

                                    </div>


                                    <div className="min-w-0">

                                        <p className="font-semibold truncate">

                                            {task.assignedTo?.name ||
                                                "Unknown"}

                                        </p>


                                        <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">

                                            <Mail
                                                size={13}
                                            />

                                            <span className="truncate">

                                                {task.assignedTo?.email ||
                                                    "-"}

                                            </span>

                                        </div>

                                    </div>

                                </div>

                            </div>


                            {/* ASSIGNED BY */}

                            <div className="p-4 bg-slate-50 rounded-2xl mt-4">

                                <p className="text-xs text-slate-400 uppercase font-semibold">

                                    Assigned By

                                </p>


                                <div className="flex items-center gap-3 mt-4">

                                    <div className="h-11 w-11 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold">

                                        {task.assignedBy?.name
                                            ?.charAt(0)
                                            ?.toUpperCase()}

                                    </div>


                                    <div className="min-w-0">

                                        <p className="font-semibold truncate">

                                            {task.assignedBy?.name ||
                                                "Admin"}

                                        </p>


                                        <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">

                                            <Mail
                                                size={13}
                                            />

                                            <span className="truncate">

                                                {task.assignedBy?.email ||
                                                    "-"}

                                            </span>

                                        </div>

                                    </div>

                                </div>

                            </div>


                            {/* DEADLINE ALERT */}

                            {isOverdue && (

                                <div className="mt-4 p-4 bg-red-50 rounded-2xl">

                                    <div className="flex gap-3">

                                        <AlertTriangle
                                            size={20}
                                            className="text-red-600 shrink-0"
                                        />

                                        <div>

                                            <p className="font-semibold text-red-700">

                                                Task is overdue

                                            </p>

                                            <p className="text-xs text-red-600 mt-1">

                                                Please complete this task as soon as possible.

                                            </p>

                                        </div>

                                    </div>

                                </div>

                            )}

                        </div>

                    </div>

                </main>

            </div>

        </div>

    );

}


export default TaskDetails;