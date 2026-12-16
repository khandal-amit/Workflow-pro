import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role }) {

    const token = localStorage.getItem("token");

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    console.log("PROTECTED ROUTE:", {
        token,
        user,
        requiredRole: role
    });


    if (!token || !user) {
        return <Navigate to="/" replace />;
    }


    if (role && user.role !== role) {

        return (
            <Navigate
                to={
                    user.role === "Admin"
                        ? "/admin"
                        : "/employee"
                }
                replace
            />
        );

    }


    return children;
}

export default ProtectedRoute;