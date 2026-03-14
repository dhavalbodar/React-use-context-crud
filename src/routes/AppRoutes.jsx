import { Routes, Route } from "react-router-dom";
import React, { Suspense, lazy } from "react";

import ProtectedRoute from "../components/ProtectedRoute";

const Login = lazy(() => import("../pages/Login"));
const Products = lazy(() => import("../pages/Products"));

function AppRoutes() {

    return (
        <Suspense fallback={<h2>Loading...</h2>}>

            <Routes>

                <Route path="/login" element={<Login />} />

                <Route
                    path="/products"
                    element={
                        <ProtectedRoute>
                            <Products />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </Suspense>
    );
}

export default AppRoutes;