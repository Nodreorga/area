import { Routes, Route, Navigate } from "react-router";

import { AppLayout } from "./layouts/AppLayout.tsx";

import Login from "./pages/public/login.tsx"
import Register from "./pages/public/register.tsx"

import Dashboard from "./pages/protected/dashboard.tsx"
import Services from "./pages/protected/services.tsx"
import Workflows from "./pages/protected/workflows.tsx"

const isAuthenticated = false;

function RootRedirect() {
    return <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />;
}

export default function App() {

    return (
        <Routes>
            <Route path="/" element={<RootRedirect />} />

            <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<Dashboard />}/>
                <Route path="/services" element={<Services />}/>
                <Route path="/workflows" element={<Workflows />}/>
            </Route>

            <Route path="/login" element={<Login />}/>
            <Route path="/register" element={<Register />}/>
        </Routes>
    );
}
