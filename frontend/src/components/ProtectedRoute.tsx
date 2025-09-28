import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface ProtectedRouteProps {
    children: JSX.Element;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
    const { user, isLoading } = useAuth();

    // While checking for user data, show a simple loading message.
    if (isLoading) {
        return <div className="flex h-screen items-center justify-center">Authenticating...</div>;
    }

    // If loading is finished and there is no user, redirect to the login page.
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // If loading is finished and a user exists, show the requested page.
    return children;
};

export default ProtectedRoute;