import { Navigate, Outlet } from "react-router-dom";
import { useUserContext } from "../context/userContext";

function ProtectedAdminRoutes () {
    
    const { user, isLoading } = useUserContext();

    if (isLoading) return null;

    if (!user) {
        return <Navigate to="/" replace/>
    }

    if (user?.role !== 'admin') {
        return <Navigate to="/" replace/>
    }

    return <Outlet />
}

export default ProtectedAdminRoutes;