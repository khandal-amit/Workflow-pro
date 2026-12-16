import { useState } from "react";

import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    LogIn,
    Loader2
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import api from "../services/api";


function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);


    const handleLogin = async (e) => {

        e.preventDefault();

        if (!email || !password) {

            alert("Please enter email and password");

            return;
        }


        try {

            setLoading(true);


            const response = await api.post(
                "/auth/login",
                {
                    email,
                    password
                }
            );


            console.log(
                "LOGIN RESPONSE:",
                response.data
            );


            const token = response.data.token;

            const user = response.data.user;


            if (!token || !user) {

                alert(
                    "Login response is missing token or user data"
                );

                return;
            }


            localStorage.setItem(
                "token",
                token
            );


            localStorage.setItem(
                "user",
                JSON.stringify(user)
            );


            // Admin dashboard

            if (user.role === "Admin") {

                navigate("/admin");

            }

            // Employee dashboard

            else {

                navigate("/employee");

            }


        } catch (error) {

            console.error(
                "LOGIN ERROR:",
                error
            );


            if (error.response) {

                alert(
                    error.response.data?.message ||
                    "Invalid email or password"
                );

            } else {

                alert(
                    "Cannot connect to backend. Make sure backend server is running."
                );

            }

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-5">


            <div className="w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-2">


                {/* ================= LEFT SIDE ================= */}

                <div className="hidden lg:flex bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-900 text-white p-12 flex-col justify-between">


                    <div>

                        <h1 className="text-4xl font-bold">

                            WorkFlow
                            <span className="text-indigo-200">
                                Pro
                            </span>

                        </h1>


                        <p className="text-indigo-100 mt-3">

                            Team & Task Management System

                        </p>

                    </div>


                    <div>

                        <h2 className="text-4xl font-bold leading-tight">

                            Manage work.
                            <br />

                            Build momentum.

                        </h2>


                        <p className="text-indigo-100 mt-5 max-w-md leading-relaxed">

                            Assign tasks, track progress and
                            keep your entire team aligned
                            from one powerful workspace.

                        </p>


                        <div className="grid grid-cols-2 gap-3 mt-8">


                            <div className="bg-white/10 rounded-2xl p-4">

                                <p className="text-2xl font-bold">
                                    Tasks
                                </p>

                                <p className="text-sm text-indigo-100">
                                    Organized
                                </p>

                            </div>


                            <div className="bg-white/10 rounded-2xl p-4">

                                <p className="text-2xl font-bold">
                                    Teams
                                </p>

                                <p className="text-sm text-indigo-100">
                                    Connected
                                </p>

                            </div>


                        </div>

                    </div>


                    <p className="text-xs text-indigo-200">

                        © 2026 WorkFlow Pro

                    </p>


                </div>


                {/* ================= RIGHT SIDE ================= */}

                <div className="p-7 sm:p-10 lg:p-12 flex items-center">


                    <div className="w-full max-w-md mx-auto">


                        {/* Mobile Logo */}

                        <div className="lg:hidden mb-8">

                            <h1 className="text-3xl font-bold text-slate-900">

                                WorkFlow
                                <span className="text-indigo-600">
                                    Pro
                                </span>

                            </h1>

                        </div>


                        {/* Heading */}

                        <div className="mb-8">

                            <p className="text-indigo-600 text-sm font-semibold">

                                WELCOME BACK

                            </p>


                            <h2 className="text-3xl font-bold text-slate-900 mt-2">

                                Sign in to your account

                            </h2>


                            <p className="text-slate-500 mt-2">

                                Enter your credentials to continue.

                            </p>

                        </div>


                        {/* FORM */}

                        <form
                            onSubmit={handleLogin}
                            className="space-y-5"
                        >


                            {/* EMAIL */}

                            <div>

                                <label className="text-sm font-semibold text-slate-700">

                                    Email Address

                                </label>


                                <div className="relative mt-2">


                                    <Mail
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />


                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) =>
                                            setEmail(
                                                e.target.value
                                            )
                                        }
                                        placeholder="you@example.com"
                                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                                    />


                                </div>

                            </div>


                            {/* PASSWORD */}

                            <div>

                                <label className="text-sm font-semibold text-slate-700">

                                    Password

                                </label>


                                <div className="relative mt-2">


                                    <Lock
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />


                                    <input
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        required
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(
                                                e.target.value
                                            )
                                        }
                                        placeholder="Enter your password"
                                        className="w-full pl-11 pr-12 py-3.5 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                                    />


                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(
                                                !showPassword
                                            )
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                    >

                                        {showPassword
                                            ? (
                                                <EyeOff size={19} />
                                            )
                                            : (
                                                <Eye size={19} />
                                            )
                                        }

                                    </button>


                                </div>

                            </div>


                            {/* LOGIN BUTTON */}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold flex items-center justify-center gap-2"
                            >

                                {loading ? (

                                    <>

                                        <Loader2
                                            size={19}
                                            className="animate-spin"
                                        />

                                        Signing in...

                                    </>

                                ) : (

                                    <>

                                        <LogIn size={19} />

                                        Sign In

                                    </>

                                )}

                            </button>


                        </form>


                        <p className="text-xs text-center text-slate-400 mt-8">

                            WorkFlow Pro • Secure Team Workspace

                        </p>


                    </div>

                </div>


            </div>

        </div>

    );

}


export default Login;