import {
    LayoutDashboard,
    ClipboardList,
    LogOut,
    UserCircle,
    X,
    Users
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";


function Sidebar({
    role,
    mobileOpen,
    setMobileOpen
}) {

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user")
    );


    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/");

    };


    return (
        <>

            {/* Mobile Overlay */}

            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}


            {/* Sidebar */}

            <aside
                className={`
                    fixed
                    top-0
                    left-0
                    z-50
                    h-screen
                    w-72
                    bg-slate-950
                    text-white
                    transform
                    transition-transform
                    duration-300
                    lg:translate-x-0
                    ${
                        mobileOpen
                            ? "translate-x-0"
                            : "-translate-x-full"
                    }
                `}
            >

                <div className="h-full flex flex-col">


                    {/* ================= LOGO ================= */}

                    <div className="px-6 py-6 flex items-center justify-between">

                        <div>

                            <h1 className="text-2xl font-bold">
                                WorkFlow
                                <span className="text-indigo-400">
                                    Pro
                                </span>
                            </h1>

                            <p className="text-xs text-slate-400 mt-1">
                                Team & Task Management
                            </p>

                        </div>


                        {/* Mobile Close */}

                        <button
                            onClick={() =>
                                setMobileOpen(false)
                            }
                            className="lg:hidden text-slate-400 hover:text-white"
                        >
                            <X size={22} />
                        </button>

                    </div>


                    {/* ================= USER PROFILE ================= */}

                    <div className="mx-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">

                        <div className="flex items-center gap-3">

                            <div className="h-11 w-11 rounded-full bg-indigo-600 flex items-center justify-center">

                                <UserCircle size={26} />

                            </div>


                            <div className="min-w-0">

                                <p className="font-semibold truncate">
                                    {user?.name || "User"}
                                </p>

                                <p className="text-xs text-slate-400 truncate">
                                    {user?.email || ""}
                                </p>

                            </div>

                        </div>


                        <div className="mt-3">

                            <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-medium">
                                {role}
                            </span>

                        </div>

                    </div>


                    {/* ================= NAVIGATION ================= */}

                    <nav className="flex-1 px-4 mt-8 space-y-2">


                        {/* Dashboard */}

                        <NavLink
                            to={
                                role === "Admin"
                                    ? "/admin"
                                    : "/employee"
                            }
                            onClick={() =>
                                setMobileOpen(false)
                            }
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-xl transition
                                ${
                                    isActive
                                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                                        : "text-slate-400 hover:bg-slate-900 hover:text-white"
                                }`
                            }
                        >

                            <LayoutDashboard size={20} />

                            <span>
                                Dashboard
                            </span>

                        </NavLink>


                        {/* Employees - ADMIN ONLY */}

                        {role === "Admin" && (

                            <NavLink
                                to="/employees"
                                onClick={() =>
                                    setMobileOpen(false)
                                }
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-xl transition
                                    ${
                                        isActive
                                            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                                            : "text-slate-400 hover:bg-slate-900 hover:text-white"
                                    }`
                                }
                            >

                                <Users size={20} />

                                <span>
                                    Employees
                                </span>

                            </NavLink>

                        )}


                        {/* Tasks */}

                        <NavLink
                            to="/tasks"
                            onClick={() =>
                                setMobileOpen(false)
                            }
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-xl transition
                                ${
                                    isActive
                                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                                        : "text-slate-400 hover:bg-slate-900 hover:text-white"
                                }`
                            }
                        >

                            <ClipboardList size={20} />

                            <span>
                                Tasks
                            </span>

                        </NavLink>

                    </nav>


                    {/* ================= LOGOUT ================= */}

                    <div className="p-4 border-t border-slate-800">

                        <button
                            onClick={logout}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition"
                        >

                            <LogOut size={20} />

                            <span>
                                Logout
                            </span>

                        </button>

                    </div>

                </div>

            </aside>

        </>
    );
}


export default Sidebar;