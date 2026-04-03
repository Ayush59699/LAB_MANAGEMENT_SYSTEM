import { Navigate, Outlet } from "react-router-dom";
import { PERMISSIONS } from "../utils/permissions";

const PermissionRoute = ({ permission }) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        return <Navigate to="/" />;
    }

    const userPermissions = PERMISSIONS[user.role];

    if (!userPermissions || !userPermissions[permission]) {
        return <Navigate to="/" />;
    }

    return <Outlet />;
};

export default PermissionRoute;
