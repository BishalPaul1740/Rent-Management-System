import { Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "../pages/auth/LoginPage";
import SignupPage from "../pages/auth/SignupPage";
import LandingPage from "../pages/auth/LandingPage";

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

import TenantHomePage
from "../pages/tenant/TenantHomePage";

import TenantRoute from "./TenantRoute";

import TenantPropertyPage
from "../pages/tenant/TenantPropertyPage";

import TenantPaymentSuccessPage
from "../pages/tenant/TenantPaymentSuccessPage";

import TenantPaymentHistoryPage from "../pages/tenant/TenantPaymentHistoryPage";

import TenantComplaintCard from "../components/tenant/TenantComplaintCard";

import TenantComplaintsPage
from "../pages/tenant/TenantComplaintsPage";




const AppRoutes = ()=>{

  return (
    <Routes>

      <Route
        path="/"
        element={<LandingPage />}
      />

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

        <Route
            path="/tenant/home"
            element={
                <ProtectedRoute>

                <TenantRoute>

                    <TenantHomePage />

                </TenantRoute>

                </ProtectedRoute>
            }
        />


        <Route
            path="/tenant/property"
            element={
                <ProtectedRoute>

                <TenantRoute>

                    <TenantPropertyPage />

                </TenantRoute>

                </ProtectedRoute>
            }
        />


        <Route
  path="/tenant/payment-success"
  element={
    <ProtectedRoute>

      <TenantRoute>

        <TenantPaymentSuccessPage />

      </TenantRoute>

    </ProtectedRoute>
  }
/>

        <Route
  path="/tenant/payments"
  element={
    <ProtectedRoute>

      <TenantRoute>

        <TenantPaymentHistoryPage />

      </TenantRoute>

    </ProtectedRoute>
  }
/>

        <Route
  path="/tenant/complaints"
  element={
    <ProtectedRoute>

      <TenantRoute>

        <TenantComplaintsPage />

      </TenantRoute>

    </ProtectedRoute>
  }
/>


    </Routes>
  );
};

export default AppRoutes;