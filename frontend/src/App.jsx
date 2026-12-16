import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";

import Employees from "./pages/Employees";
import Tasks from "./pages/Tasks";
import TaskDetails from "./pages/TaskDetails";

import ProtectedRoute from "./components/ProtectedRoute";


function App() {

    return (

        <BrowserRouter>

            <Routes>


                {/* ================= LOGIN ================= */}

                <Route
                    path="/"
                    element={<Login />}
                />


                {/* ================= ADMIN ================= */}

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute role="Admin">
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />


                {/* ================= EMPLOYEE ================= */}

                <Route
                    path="/employee"
                    element={
                        <ProtectedRoute role="Employee">
                            <EmployeeDashboard />
                        </ProtectedRoute>
                    }
                />


                {/* ================= EMPLOYEES ================= */}

                <Route
                    path="/employees"
                    element={
                        <ProtectedRoute role="Admin">
                            <Employees />
                        </ProtectedRoute>
                    }
                />


                {/* ================= TASKS ================= */}

                <Route
                    path="/tasks"
                    element={
                        <ProtectedRoute>
                            <Tasks />
                        </ProtectedRoute>
                    }
                />


                {/* ================= TASK DETAILS ================= */}

                <Route
                    path="/tasks/:id"
                    element={
                        <ProtectedRoute>
                            <TaskDetails />
                        </ProtectedRoute>
                    }
                />


                {/* ================= UNKNOWN URL ================= */}

                <Route
                    path="*"
                    element={
                        <Navigate
                            to="/"
                            replace
                        />
                    }
                />

            </Routes>

        </BrowserRouter>

    );

}


export default App;