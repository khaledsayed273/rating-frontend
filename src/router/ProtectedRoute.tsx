import { matchPath, Navigate, useLocation } from "react-router";
import AppLayout from "../layout/AppLayout";
import PageMeta from "../components/common/PageMeta";
import { ReactNode } from "react";
import { rolePermissions } from "./Roles";

export const ProtectedRoute = ({ children }: { children: ReactNode }) => {
    const account_email = localStorage.getItem("account_email");
    const roleId = Number(localStorage.getItem("roleId"));
    const role = localStorage.getItem("role")
    const location = useLocation();

    if (!account_email) {
        return <Navigate to="/signin" replace />;
    }

    const currentPath = location.pathname;

    const allowedPaths = [
        ...(rolePermissions[roleId] || []),
        ...(rolePermissions[role || ""] || []),
    ];

    const effectivePaths = allowedPaths.length > 0 ? allowedPaths : rolePermissions.default;

    const isAllowed = effectivePaths.some((path) =>
        matchPath({ path, end: true }, currentPath)
    );

    if (!isAllowed) {
        return <Navigate to="/profile" replace />;
    }


    return (
        <>
            {location.pathname === "/" && (
                <PageMeta
                    key={location.pathname}
                    title="الصفحة الرئيسية | نظام التقييم"
                    description="الصفحة الرئيسية لنظام التقييم"
                />
            )}
            <AppLayout>{children}</AppLayout>
        </>
    )
};


export const GuestRoute = ({ children }: { children: ReactNode }) => {
    const account_email = localStorage.getItem("account_email");
    return !account_email ? children : <Navigate to="/" replace />;
};