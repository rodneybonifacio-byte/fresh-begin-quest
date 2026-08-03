// src/routes/route.utils.ts
import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";

export type ProtectedRouteItem = {
    path: string;
    permission?: string;
    component: () => Promise<{ default: React.ComponentType<any> }>;
};

// Retry dynamic imports (stale chunk / transient network) before failing
const lazyWithRetry = (factory: ProtectedRouteItem["component"]) =>
    lazy(async () => {
        try {
            return await factory();
        } catch (err) {
            await new Promise((r) => setTimeout(r, 400));
            try {
                return await factory();
            } catch {
                // stale deploy: force a clean reload
                window.dispatchEvent(new ErrorEvent("error", { message: "Failed to fetch dynamically imported module" }));
                throw err;
            }
        }
    });

export const generateProtectedRoutes = (routes: ProtectedRouteItem[]): RouteObject[] => {
    return routes.map(({ path, permission, component }) => {
        const LazyComponent = lazyWithRetry(component);

        return {
            path,
            element: (
                <ProtectedRoute requiredPermission={permission}>
                    <LazyComponent />
                </ProtectedRoute>
            ),
        };
    });
};
