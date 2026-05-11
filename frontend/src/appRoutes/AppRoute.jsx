import { Routes, Route } from "react-router-dom";

import LoginPage from "../pages/auth/LoginPage";
import SignupPage from "../pages/auth/SignupPage";

import OwnerHomePage from "../pages/owner/OwnerHomePage";

import ProtectedRoute from "./ProtectedRoute";
import OwnerRoute from "./OwnerRoute";

import OwnerPropertiesPage
from "../pages/owner/OwnerPropertiesPage";

import OwnerDashboardPage
from "../pages/owner/OwnerDashboardPage";

import PropertyDetailsPage
from "../pages/owner/PropertyDetailsPage";

import OwnerComplaintsPage
from "../pages/owner/OwnerComplaintsPage";


const AppRoutes = ()=>{

  return (
    <Routes>

      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route
        path="/signup"
        element={<SignupPage />}
      />

      <Route
        path="/owner/home"
        element={
          <ProtectedRoute>

            <OwnerRoute>

              <OwnerHomePage />

            </OwnerRoute>

          </ProtectedRoute>
        }
      />


      <Route
        path="/owner/properties"
        element={
            <ProtectedRoute>

            <OwnerRoute>

                <OwnerPropertiesPage />

            </OwnerRoute>

            </ProtectedRoute>
        }
        />

    

            <Route
        path="/owner/dashboard"
        element={
            <ProtectedRoute>

            <OwnerRoute>

                <OwnerDashboardPage />

            </OwnerRoute>

            </ProtectedRoute>
        }
        />

        <Route
        path="/owner/property/:id"
        element={
            <ProtectedRoute>

            <OwnerRoute>

                <PropertyDetailsPage />

            </OwnerRoute>

            </ProtectedRoute>
        }
        />

        <Route
            path="/owner/complaints"
            element={
                <ProtectedRoute>

                <OwnerRoute>

                    <OwnerComplaintsPage />

                </OwnerRoute>

                </ProtectedRoute>
            }
        />

    </Routes>
  );
};

export default AppRoutes;