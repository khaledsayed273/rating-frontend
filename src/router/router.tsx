import React, { Suspense } from "react";
import { createBrowserRouter, Outlet } from "react-router";
import { ProtectedRoute, GuestRoute } from "./ProtectedRoute";
import ChunkErrorBoundary from "./ChunkErrorBoundary";
import Loader from "./Loader";

const withSuspense = (element: React.ReactNode) => (
    <Suspense fallback={<Loader />}>{element}</Suspense>
);

export const router = createBrowserRouter([
    {
        element: (
            <ProtectedRoute>
                {withSuspense(<Outlet />)}
            </ProtectedRoute>
        ),
        errorElement: <ChunkErrorBoundary />,
        children: [
            { index: true, lazy: () => import("../pages/Dashboard/Home").then(m => ({ Component: m.default })) },
            { path: "permissions", lazy: () => import("../pages/Permissions/Permissions").then(m => ({ Component: m.default })) },
            { path: "users", lazy: () => import("../pages/Users/Users").then(m => ({ Component: m.default })) },
            { path: "users/:id", lazy: () => import("../pages/Users/UserDetails/UserDetails").then(m => ({ Component: m.default })) },
            { path: "competencies", lazy: () => import("../pages/Competencies/Competencies").then(m => ({ Component: m.default })) },
            { path: "profile", lazy: () => import("../pages/Profile/Profile").then(m => ({ Component: m.default })) },
        ],
    },
    {
        path: "/signin",
        element: (
            <GuestRoute>
                {withSuspense(<Outlet />)}
            </GuestRoute>
        ),
        children: [
            { index: true, lazy: () => import("../pages/Auth/SignIn").then(m => ({ Component: m.default })) },
        ],
    },
    {
        path: "*",
        lazy: () => import("../pages/OtherPage/NotFound").then(m => ({ Component: m.default })),
    },
]);
