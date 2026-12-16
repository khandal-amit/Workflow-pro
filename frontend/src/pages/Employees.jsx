import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Search,
    Plus,
    Users,
    Mail,
    Edit3,
    Trash2,
    X,
    UserPlus,
    RefreshCw
} from "lucide-react";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";


function Employees() {

    const navigate = useNavigate();

    const [employees, setEmployees] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [search, setSearch] =
        useState("");

    const [showModal, setShowModal] =
        useState(false);

    const [editingEmployee, setEditingEmployee] =
        useState(null);

    const [mobileOpen, setMobileOpen] =
        useState(false);


    const [form, setForm] = useState({

        name: "",
        email: "",
        password: ""

    });


    // ================= FETCH EMPLOYEES =================

    const fetchEmployees = async () => {

        try {

            setLoading(true);

            const response =
                await api.get("/users");

            setEmployees(
                response.data.employees || []
            );

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to load employees"
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchEmployees();

    }, []);


    // ================= SEARCH =================

    const filteredEmployees = useMemo(() => {

        return employees.filter(
            (employee) => {

                const value =
                    search.toLowerCase();

                return (
                    employee.name
                        ?.toLowerCase()
                        .includes(value) ||

                    employee.email
                        ?.toLowerCase()
                        .includes(value)
                );

            }
        );

    }, [employees, search]);


    // ================= FORM =================

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]:
                e.target.value

        });

    };


    // ================= OPEN ADD =================

    const openAddModal = () => {

        setEditingEmployee(null);

        setForm({

            name: "",
            email: "",
            password: ""

        });

        setShowModal(true);

    };


    // ================= OPEN EDIT =================

    const openEditModal = (employee) => {

        setEditingEmployee(employee);

        setForm({

            name: employee.name || "",

            email: employee.email || "",

            password: ""

        });

        setShowModal(true);

    };


    // ================= SAVE =================

    const handleSubmit = async (e) => {

        e.preventDefault();


        try {

            if (editingEmployee) {

                const data = {

                    name: form.name,

                    email: form.email

                };


                if (form.password) {

                    data.password =
                        form.password;

                }


                await api.put(
                    `/users/${editingEmployee._id}`,
                    data
                );


                alert(
                    "Employee updated successfully"
                );

            } else {

                await api.post(
                    "/users",
                    form
                );


                alert(
                    "Employee created successfully"
                );

            }


            setShowModal(false);

            fetchEmployees();

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );

        }

    };


    // ================= DELETE =================

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this employee?"
            );


        if (!confirmDelete) {
            return;
        }


        try {

            await api.delete(
                `/users/${id}`
            );


            setEmployees(
                employees.filter(
                    (employee) =>
                        employee._id !== id
                )
            );


            alert(
                "Employee deleted successfully"
            );

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Failed to delete employee"
            );

        }

    };


    return (

        <div className="min-h-screen bg-slate-100">


            {/* ================= SIDEBAR ================= */}

            <Sidebar
                role="Admin"
                mobileOpen={mobileOpen}
                setMobileOpen={setMobileOpen}
            />


            <div className="lg:ml-72">


                {/* ================= NAVBAR ================= */}

                <Navbar
                    title="Employees"
                    setMobileOpen={setMobileOpen}
                />


                <main className="p-5 lg:p-8">


                    {/* ================= HEADER ================= */}

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">


                        <div>

                            <p className="text-indigo-600 text-sm font-semibold">

                                TEAM MANAGEMENT

                            </p>


                            <h1 className="text-3xl font-bold text-slate-900 mt-1">

                                Employees

                            </h1>


                            <p className="text-slate-500 mt-1">

                                Manage your team members and their accounts.

                            </p>

                        </div>


                        <div className="flex gap-3">


                            <button
                                onClick={fetchEmployees}
                                className="h-11 w-11 bg-white border border-slate-200 rounded-xl flex items-center justify-center hover:bg-slate-50"
                            >

                                <RefreshCw
                                    size={19}
                                />

                            </button>


                            <button
                                onClick={openAddModal}
                                className="flex items-center gap-2 px-5 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700"
                            >

                                <Plus size={19} />

                                Add Employee

                            </button>

                        </div>

                    </div>


                    {/* ================= STATS ================= */}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">


                        <div className="bg-white border border-slate-200 rounded-2xl p-5">

                            <div className="flex items-center gap-3">

                                <div className="h-11 w-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">

                                    <Users size={22} />

                                </div>


                                <div>

                                    <p className="text-sm text-slate-500">

                                        Total Employees

                                    </p>

                                    <p className="text-2xl font-bold">

                                        {employees.length}

                                    </p>

                                </div>

                            </div>

                        </div>


                        <div className="bg-white border border-slate-200 rounded-2xl p-5">

                            <div className="flex items-center gap-3">

                                <div className="h-11 w-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">

                                    <UserPlus size={22} />

                                </div>


                                <div>

                                    <p className="text-sm text-slate-500">

                                        Active Team

                                    </p>

                                    <p className="text-2xl font-bold">

                                        {employees.length}

                                    </p>

                                </div>

                            </div>

                        </div>


                        <div className="bg-white border border-slate-200 rounded-2xl p-5">

                            <div className="flex items-center gap-3">

                                <div className="h-11 w-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">

                                    <Mail size={22} />

                                </div>


                                <div>

                                    <p className="text-sm text-slate-500">

                                        Search Results

                                    </p>

                                    <p className="text-2xl font-bold">

                                        {filteredEmployees.length}

                                    </p>

                                </div>

                            </div>

                        </div>


                    </div>


                    {/* ================= SEARCH ================= */}

                    <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6">

                        <div className="relative">

                            <Search
                                size={20}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />


                            <input
                                type="text"
                                value={search}
                                onChange={(e) =>
                                    setSearch(
                                        e.target.value
                                    )
                                }
                                placeholder="Search employees by name or email..."
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                            />

                        </div>

                    </div>


                    {/* ================= EMPLOYEE TABLE ================= */}

                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">


                        {loading ? (

                            <div className="p-12 text-center text-slate-500">

                                Loading employees...

                            </div>

                        ) : filteredEmployees.length === 0 ? (

                            <div className="p-14 text-center">

                                <Users
                                    size={45}
                                    className="mx-auto text-slate-300"
                                />

                                <h3 className="font-bold text-lg mt-4">

                                    No employees found

                                </h3>

                                <p className="text-sm text-slate-500 mt-1">

                                    Add an employee or try another search.

                                </p>


                                <button
                                    onClick={openAddModal}
                                    className="mt-5 px-5 py-3 bg-indigo-600 text-white rounded-xl font-semibold"
                                >

                                    Add Employee

                                </button>

                            </div>

                        ) : (

                            <div className="overflow-x-auto">

                                <table className="w-full">


                                    <thead className="bg-slate-50 border-b border-slate-200">

                                        <tr>

                                            <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">

                                                Employee

                                            </th>


                                            <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">

                                                Email

                                            </th>


                                            <th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">

                                                Role

                                            </th>


                                            <th className="text-right px-6 py-4 text-xs font-semibold text-slate-500 uppercase">

                                                Actions

                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {filteredEmployees.map(
                                            (employee) => (

                                                <tr
                                                    key={employee._id}
                                                    className="border-b border-slate-100 hover:bg-slate-50"
                                                >


                                                    {/* EMPLOYEE */}

                                                    <td className="px-6 py-5">

                                                        <div className="flex items-center gap-3">

                                                            <div className="h-11 w-11 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">

                                                                {employee.name
                                                                    ?.charAt(0)
                                                                    ?.toUpperCase()}

                                                            </div>


                                                            <div>

                                                                <p className="font-semibold text-slate-900">

                                                                    {employee.name}

                                                                </p>

                                                                <p className="text-xs text-slate-400">

                                                                    Employee

                                                                </p>

                                                            </div>

                                                        </div>

                                                    </td>


                                                    {/* EMAIL */}

                                                    <td className="px-6 py-5">

                                                        <div className="flex items-center gap-2 text-slate-600">

                                                            <Mail
                                                                size={16}
                                                            />

                                                            {employee.email}

                                                        </div>

                                                    </td>


                                                    {/* ROLE */}

                                                    <td className="px-6 py-5">

                                                        <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">

                                                            {employee.role}

                                                        </span>

                                                    </td>


                                                    {/* ACTIONS */}

                                                    <td className="px-6 py-5">

                                                        <div className="flex justify-end gap-2">


                                                            <button
                                                                onClick={() =>
                                                                    openEditModal(
                                                                        employee
                                                                    )
                                                                }
                                                                className="h-9 w-9 rounded-lg bg-slate-100 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 flex items-center justify-center"
                                                            >

                                                                <Edit3
                                                                    size={17}
                                                                />

                                                            </button>


                                                            <button
                                                                onClick={() =>
                                                                    handleDelete(
                                                                        employee._id
                                                                    )
                                                                }
                                                                className="h-9 w-9 rounded-lg bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-600 flex items-center justify-center"
                                                            >

                                                                <Trash2
                                                                    size={17}
                                                                />

                                                            </button>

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

                </main>

            </div>


            {/* ================= MODAL ================= */}

            {showModal && (

                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-5">


                    <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl">


                        {/* MODAL HEADER */}

                        <div className="flex items-center justify-between p-6 border-b border-slate-200">

                            <div>

                                <h2 className="text-xl font-bold">

                                    {editingEmployee
                                        ? "Edit Employee"
                                        : "Add Employee"}

                                </h2>

                                <p className="text-sm text-slate-500 mt-1">

                                    {editingEmployee
                                        ? "Update employee information"
                                        : "Create a new employee account"}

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


                            <div>

                                <label className="text-sm font-semibold">

                                    Full Name

                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Employee name"
                                    className="w-full mt-2 px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500"
                                />

                            </div>


                            <div>

                                <label className="text-sm font-semibold">

                                    Email Address

                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="employee@example.com"
                                    className="w-full mt-2 px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500"
                                />

                            </div>


                            <div>

                                <label className="text-sm font-semibold">

                                    {editingEmployee
                                        ? "New Password (optional)"
                                        : "Password"}

                                </label>

                                <input
                                    type="password"
                                    name="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    required={!editingEmployee}
                                    placeholder={
                                        editingEmployee
                                            ? "Leave blank to keep current password"
                                            : "Minimum 6 characters"
                                    }
                                    className="w-full mt-2 px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500"
                                />

                            </div>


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

                                    {editingEmployee
                                        ? "Save Changes"
                                        : "Create Employee"}

                                </button>


                            </div>


                        </form>

                    </div>

                </div>

            )}

        </div>

    );

}


export default Employees;