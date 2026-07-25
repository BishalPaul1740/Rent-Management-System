# PASS 3 — END-TO-END FEATURE IMPLEMENTATION, FRONTEND ARCHITECTURE, SECURITY & THIRD-PARTY INTEGRATIONS

This document is grounded in the implementation present in the repository. It describes how the application works end to end, from the React UI to the Express routes, controllers, models, and MongoDB data flow.

---

## 1. FRONTEND ARCHITECTURE

### 1.1 Overall frontend structure

The frontend is a React + Vite application with role-based pages for owners and tenants. The application entry point is [frontend/src/main.jsx](frontend/src/main.jsx), which wires up:

- BrowserRouter for routing
- AuthProvider from [frontend/src/context/AuthContext.jsx](frontend/src/context/AuthContext.jsx)
- the main app component from [frontend/src/App.jsx](frontend/src/App.jsx)

The core frontend folders are:

- [frontend/src/pages](frontend/src/pages) — route-level page components
- [frontend/src/components](frontend/src/components) — reusable feature components
- [frontend/src/layouts](frontend/src/layouts) — page shell layouts
- [frontend/src/context](frontend/src/context) — shared auth state
- [frontend/src/hooks](frontend/src/hooks) — custom logic hooks
- [frontend/src/api](frontend/src/api) — API wrapper modules
- [frontend/src/utils](frontend/src/utils) — browser-side helpers such as Razorpay loading and local storage access

### 1.2 Component hierarchy

The application uses a simple and practical hierarchy:

```text
BrowserRouter
  -> AuthProvider
    -> AppRoutes
      -> Public routes: Landing, Login, Signup
      -> Protected routes
        -> OwnerRoute / TenantRoute wrappers
          -> OwnerLayout or TenantLayout
            -> Topbar + Page content + feature components
```

### 1.3 Page hierarchy

Public pages:

- [frontend/src/pages/auth/LandingPage.jsx](frontend/src/pages/auth/LandingPage.jsx)
- [frontend/src/pages/auth/LoginPage.jsx](frontend/src/pages/auth/LoginPage.jsx)
- [frontend/src/pages/auth/SignupPage.jsx](frontend/src/pages/auth/SignupPage.jsx)

Owner pages:

- [frontend/src/pages/owner/OwnerHomePage.jsx](frontend/src/pages/owner/OwnerHomePage.jsx)
- [frontend/src/pages/owner/OwnerPropertiesPage.jsx](frontend/src/pages/owner/OwnerPropertiesPage.jsx)
- [frontend/src/pages/owner/OwnerDashboardPage.jsx](frontend/src/pages/owner/OwnerDashboardPage.jsx)
- [frontend/src/pages/owner/PropertyDetailsPage.jsx](frontend/src/pages/owner/PropertyDetailsPage.jsx)
- [frontend/src/pages/owner/OwnerComplaintsPage.jsx](frontend/src/pages/owner/OwnerComplaintsPage.jsx)

Tenant pages:

- [frontend/src/pages/tenant/TenantHomePage.jsx](frontend/src/pages/tenant/TenantHomePage.jsx)
- [frontend/src/pages/tenant/TenantPropertyPage.jsx](frontend/src/pages/tenant/TenantPropertyPage.jsx)
- [frontend/src/pages/tenant/TenantPaymentHistoryPage.jsx](frontend/src/pages/tenant/TenantPaymentHistoryPage.jsx)
- [frontend/src/pages/tenant/TenantPaymentSuccessPage.jsx](frontend/src/pages/tenant/TenantPaymentSuccessPage.jsx)
- [frontend/src/pages/tenant/TenantComplaintsPage.jsx](frontend/src/pages/tenant/TenantComplaintsPage.jsx)

### 1.4 Shared components

Shared UI is centered around:

- [frontend/src/components/common/Topbar.jsx](frontend/src/components/common/Topbar.jsx)
- [frontend/src/components/common/ProfileModal.jsx](frontend/src/components/common/ProfileModal.jsx)

The Topbar is reused by both owner and tenant layouts and provides the logout/profile actions. The ProfileModal reads the current auth user from context.

### 1.5 State management

The frontend uses two state layers:

1. React local state for page-level UI and form state
   - Examples: the signup form, property modal form, complaint modal, tenant assignment modal
2. Context-based auth state
   - [frontend/src/context/AuthContext.jsx](frontend/src/context/AuthContext.jsx)

The auth context stores:

- user
- token
- login()
- logout()
- isAuthenticated

The context persists authentication state by reading from browser storage through [frontend/src/utils/localStorage.js](frontend/src/utils/localStorage.js).

### 1.6 Custom hooks

The main custom hook is [frontend/src/hooks/useRazorpay.js](frontend/src/hooks/useRazorpay.js). It encapsulates the entire payment experience:

- load the Razorpay SDK
- create an order via the API layer
- open the Razorpay checkout modal
- verify payment via the backend
- navigate to the success page

This is a good example of separating UI logic from page components.

### 1.7 Services and API layer

The frontend uses a thin API layer in [frontend/src/api](frontend/src/api):

- [frontend/src/api/auth/authApi.js](frontend/src/api/auth/authApi.js)
- [frontend/src/api/property/propertyApi.js](frontend/src/api/property/propertyApi.js)
- [frontend/src/api/rent/rentApi.js](frontend/src/api/rent/rentApi.js)
- [frontend/src/api/payment/paymentApi.js](frontend/src/api/payment/paymentApi.js)
- [frontend/src/api/dashboard/dashboardApi.js](frontend/src/api/dashboard/dashboardApi.js)
- [frontend/src/api/complaint/complaintApi.jsx](frontend/src/api/complaint/complaintApi.jsx)
- [frontend/src/api/tenant/tenantApi.js](frontend/src/api/tenant/tenantApi.js)

These modules are simple wrappers around a shared Axios instance.

### 1.8 Axios configuration

The base client is [frontend/src/api/axios.js](frontend/src/api/axios.js). It:

- points to the backend base URL: http://localhost:3000/api
- sets JSON headers
- injects the Authorization header from local storage into every request

This makes the frontend consistent and keeps auth handling centralized.

### 1.9 Routing and protected routes

Routing is defined in [frontend/src/appRoutes/AppRoute.jsx](frontend/src/appRoutes/AppRoute.jsx). The app uses route wrappers:

- [frontend/src/appRoutes/ProtectedRoute.jsx](frontend/src/appRoutes/ProtectedRoute.jsx) — blocks unauthenticated users
- [frontend/src/appRoutes/OwnerRoute.jsx](frontend/src/appRoutes/OwnerRoute.jsx) — restricts access to owner role
- [frontend/src/appRoutes/TenantRoute.jsx](frontend/src/appRoutes/TenantRoute.jsx) — restricts access to tenant role

This structure is straightforward and effective for a small multi-role system.

### 1.10 Layout structure

The layouts are intentionally simple:

- [frontend/src/layouts/OwnerLayout.jsx](frontend/src/layouts/OwnerLayout.jsx)
- [frontend/src/layouts/TenantLayout.jsx](frontend/src/layouts/TenantLayout.jsx)

Both wrap their children in a shared page shell with a Topbar and a padded content container. This keeps page-level components focused on feature logic rather than page chrome.

### 1.11 Why the frontend is organized this way

The structure is organized to match the domain model of the application:

- pages represent user-facing screens
- components represent reusable UI pieces within those screens
- api modules isolate network calls
- hooks encapsulate business logic such as payment initiation
- context centralizes auth state

This approach is appropriate for a compact MERN app because it keeps the codebase easy to navigate while still separating concerns.

---

## 2. COMPLETE FEATURE WORKFLOWS

## 2.1 Authentication

### Objective

Allow users to sign up, log in, and access role-specific areas of the application.

### Business purpose

The system needs to distinguish between owners and tenants so that each role sees only the appropriate screens and can act on the correct data.

### User flow

1. User lands on the public landing page.
2. User clicks Signup or Login.
3. Signup creates a user record with role owner or tenant.
4. Login verifies credentials and returns a JWT.
5. The frontend stores the JWT and user object.
6. The user is redirected to the owner or tenant home route.

### Frontend flow

- Signup form is handled by [frontend/src/components/auth/SignupForm.jsx](frontend/src/components/auth/SignupForm.jsx)
- Login flow is handled by [frontend/src/components/auth/LoginForm.jsx](frontend/src/components/auth/LoginForm.jsx)
- The auth context stores credentials in [frontend/src/context/AuthContext.jsx](frontend/src/context/AuthContext.jsx)

### API flow

- Signup calls POST /api/auth/signup
- Login calls POST /api/auth/login

### Backend flow

- The controller in [backend/controller/authController.js](backend/controller/authController.js) processes the request.
- It validates required fields.
- It checks for existing users using email/username.
- It hashes the password with bcrypt.
- It creates the user document in MongoDB.
- For login, it finds the user, compares the password hash, and generates a JWT.

### Database operations

- User creation happens via the User model in [backend/models/user.model.js](backend/models/user.model.js)
- Password is stored as a bcrypt hash

### Response flow

- Signup returns the created user
- Login returns the user object and token

### UI update

- The frontend calls login() in context
- The user is redirected based on the role

### Security checks

- Password is hashed before persistence
- JWT protects subsequent API calls
- Access to owner/tenant routes is gated by route wrappers

### Validation

- Signup checks required fields
- Login checks username/password presence

### Failure cases

- Missing inputs return a 400 response
- Duplicate email/username returns a 400 response
- Invalid password returns an error

### Related files

- [backend/controller/authController.js](backend/controller/authController.js)
- [backend/models/user.model.js](backend/models/user.model.js)
- [backend/utils/token.js](backend/utils/token.js)
- [frontend/src/components/auth/LoginForm.jsx](frontend/src/components/auth/LoginForm.jsx)
- [frontend/src/components/auth/SignupForm.jsx](frontend/src/components/auth/SignupForm.jsx)

---

## 2.2 Property management

### Objective

Allow owners to create properties and view them in a list.

### Business purpose

Owners need a way to represent their rental assets and later assign tenants to them.

### User flow

1. Owner logs in.
2. Owner opens the Properties page.
3. Owner clicks Add Property.
4. Owner fills in title, address, city, state, rent amount, description.
5. The property is created and appears in the owner’s property list.

### Frontend flow

- [frontend/src/pages/owner/OwnerPropertiesPage.jsx](frontend/src/pages/owner/OwnerPropertiesPage.jsx) manages the list state and modal state.
- [frontend/src/components/property/AddPropertyModal.jsx](frontend/src/components/property/AddPropertyModal.jsx) handles form input and submit.
- [frontend/src/components/property/PropertyList.jsx](frontend/src/components/property/PropertyList.jsx) and [frontend/src/components/property/PropertyCard.jsx](frontend/src/components/property/PropertyCard.jsx) render the list.

### API flow

- POST /api/property/create-property
- GET /api/property/owner-properties
- GET /api/property/:id

### Backend flow

- The route in [backend/routes/propertyRoutes.js](backend/routes/propertyRoutes.js) sends the request to [backend/controller/propertyController.js](backend/controller/propertyController.js).
- The controller validates that the requester is an owner.
- It creates a Property document referencing the current owner.

### Database operations

- Property is written to MongoDB through the Property model in [backend/models/property.model.js](backend/models/property.model.js)

### Response flow

- The create response returns a success message and property object.
- The owner page refreshes the list after creation.

### UI update

- The list refreshes by calling the parent refresh function.
- The modal closes.

### Security checks

- Only owners can create properties.
- The request includes JWT authentication.
- Ownership is tied to req.user.userId.

### Validation

- The backend requires a title and rent amount, but the current implementation also accepts other fields from the request though it does not persist them all.

### Failure cases

- Missing ownership or invalid JWT returns an auth/authorization error.
- Server errors return 500.

### Related files

- [backend/controller/propertyController.js](backend/controller/propertyController.js)
- [backend/models/property.model.js](backend/models/property.model.js)
- [frontend/src/components/property/AddPropertyModal.jsx](frontend/src/components/property/AddPropertyModal.jsx)

---

## 2.3 Tenant allocation

### Objective

Associate a tenant with a property so the property becomes occupied and a rent record is initialized.

### Business purpose

The app needs to connect owners, properties, and tenants to allow rent tracking and future billing.

### User flow

1. Owner selects a property from the property list.
2. Owner clicks Add Tenant.
3. Owner enters a tenant username.
4. Backend validates the tenant and the property ownership.
5. The property becomes occupied.
6. A rent record is created for the current month.

### Frontend flow

- [frontend/src/pages/owner/OwnerPropertiesPage.jsx](frontend/src/pages/owner/OwnerPropertiesPage.jsx) opens the add-tenant modal for the selected property.
- [frontend/src/components/property/AddTenantModal.jsx](frontend/src/components/property/AddTenantModal.jsx) captures the username and submits it.

### API flow

- POST /api/property/:id/add-tenant

### Backend flow

- The controller in [backend/controller/propertyController.js](backend/controller/propertyController.js) finds the property.
- It confirms that the authenticated user owns the property.
- It validates that the tenant exists and has role tenant.
- It checks that the property is not already occupied.
- It updates the property record and creates a rent document.

### Database operations

- Property updates: tenant, isOccupied
- Rent creation: month, year, amount, dueDate, status pending

### Response flow

- Backend returns the updated property and rent record.
- The frontend refreshes the property list and closes the modal.

### UI update

- The property card changes from vacant to occupied.
- The owner sees the tenant name.

### Security checks

- Ownership is verified before assignment.
- Tenant role is required.
- The route is protected.

### Validation

- Username must be provided.
- The target tenant must be present and of role tenant.
- The property cannot already be occupied.

### Failure cases

- Unknown tenant returns a 400 response.
- Wrong owner returns 403.
- Already occupied returns 400.

### Related files

- [backend/controller/propertyController.js](backend/controller/propertyController.js)
- [backend/models/property.model.js](backend/models/property.model.js)
- [backend/models/rent.model.js](backend/models/rent.model.js)

---

## 2.4 Rent management

### Objective

Track monthly rental obligations for each occupied property and expose them to the tenant and owner.

### Business purpose

The application needs a recurring payables model so both sides can understand what is due and what is paid.

### User flow

1. Owner creates a property and assigns a tenant.
2. Tenant is assigned and the rent record is created for the current month.
3. The tenant sees the rent on the tenant home/property pages.
4. The tenant can pay the rent.
5. Payment updates the rent status to paid.

### Frontend flow

- Tenant view is driven by [frontend/src/pages/tenant/TenantHomePage.jsx](frontend/src/pages/tenant/TenantHomePage.jsx) and [frontend/src/pages/tenant/TenantPropertyPage.jsx](frontend/src/pages/tenant/TenantPropertyPage.jsx)
- [frontend/src/components/tenant/TenantCurrentRent.jsx](frontend/src/components/tenant/TenantCurrentRent.jsx) shows current rent status
- [frontend/src/components/tenant/PayRentButton.jsx](frontend/src/components/tenant/PayRentButton.jsx) triggers payment

### API flow

- GET /api/rent/tenant

### Backend flow

- [backend/controller/rentController.js](backend/controller/rentController.js) returns rent records for the currently authenticated tenant.
- Rent documents are created in the property assignment logic and also by the monthly cron job.

### Database operations

- Rent documents store property, tenant, owner, month, year, amount, dueDate, status, and optional payment reference.

### Response flow

- The frontend renders the most recent rent record for display.

### UI update

- The tenant sees current amount and status.
- On payment success, the status is refreshed.

### Security checks

- Rent access is scoped to the tenant’s own ID.
- Payment routes require tenant role.

### Validation

- The rent model enforces month/year and amount fields.
- The schema prevents duplicate rent records for the same property/month/year.

### Failure cases

- No rent record returns empty data.
- Payment failure returns an error from the payment layer.

### Related files

- [backend/controller/rentController.js](backend/controller/rentController.js)
- [backend/models/rent.model.js](backend/models/rent.model.js)
- [backend/utils/generateMonthlyRent.js](backend/utils/generateMonthlyRent.js)
- [backend/cron/rentCron.js](backend/cron/rentCron.js)

---

## 2.5 Dashboard

### Objective

Provide the owner with a real-time summary of current-month rent performance.

### Business purpose

Owners need a quick way to understand how much rent is paid versus pending for the current month.

### User flow

1. Owner logs in.
2. Owner opens the dashboard.
3. The frontend requests dashboard data.
4. Backend queries rent records for the current month and owner.
5. Analytics are computed and rendered.

### Frontend flow

- [frontend/src/pages/owner/OwnerDashboardPage.jsx](frontend/src/pages/owner/OwnerDashboardPage.jsx) fetches the dashboard payload.
- [frontend/src/components/dashboard/AnalyticsCard.jsx](frontend/src/components/dashboard/AnalyticsCard.jsx) renders summary metrics.
- [frontend/src/components/dashboard/RevenueSummary.jsx](frontend/src/components/dashboard/RevenueSummary.jsx) renders revenue metrics.
- [frontend/src/components/dashboard/PropertyStatusList.jsx](frontend/src/components/dashboard/PropertyStatusList.jsx) renders property-level statuses.

### API flow

- GET /api/dashboard/owner

### Backend flow

- The controller in [backend/controller/dashboardController.js](backend/controller/dashboardController.js) reads the current month/year.
- It queries rents for the owner and current month.
- It computes totalReceived and totalPending.
- It builds property-wise status objects.

### Database operations

- Reads from Rent collection, populating property and tenant information.

### Response structure

The response contains:

- analytics: current month/year, total properties, total received, total pending
- properties: an array of property status entries for each rent record

### UI update

- The dashboard renders cards and a list of property statuses.

### Security checks

- Only owners can access the route.
- The owner ID is taken from the JWT user payload.

### Validation

- The dashboard is scoped to current month and owner.

### Failure cases

- Backend returns 500 with a descriptive message if the query fails.

### Related files

- [backend/controller/dashboardController.js](backend/controller/dashboardController.js)
- [frontend/src/pages/owner/OwnerDashboardPage.jsx](frontend/src/pages/owner/OwnerDashboardPage.jsx)

---

## 2.6 Complaint management

### Objective

Allow tenants to report issues and owners to track them through a lightweight lifecycle.

### Business purpose

The system supports basic issue tracking between tenant and owner without introducing a separate support system.

### User flow

1. Tenant opens the complaints page.
2. Tenant clicks Create Complaint.
3. Tenant selects their assigned property and submits a description.
4. Backend validates the property and tenant assignment.
5. Complaint is created and visible to the owner.
6. Owner can mark it in progress.
7. Tenant can mark it resolved.

### Frontend flow

- [frontend/src/pages/tenant/TenantComplaintsPage.jsx](frontend/src/pages/tenant/TenantComplaintsPage.jsx) manages loading, modal visibility, and refresh state.
- [frontend/src/components/tenant/ComplaintFormModal.jsx](frontend/src/components/tenant/ComplaintFormModal.jsx) opens the complaint form.
- [frontend/src/pages/owner/OwnerComplaintsPage.jsx](frontend/src/pages/owner/OwnerComplaintsPage.jsx) loads complaints for the owner.
- [frontend/src/components/complaint/ComplaintCard.jsx](frontend/src/components/complaint/ComplaintCard.jsx) renders status and owner actions.

### API flow

- POST /api/complaints/create
- GET /api/complaints/owner
- GET /api/complaints/tenant
- PATCH /api/complaints/:id

### Backend flow

- [backend/controller/complaintController.js](backend/controller/complaintController.js) validates the property and tenant relationship.
- It creates a complaint record linked to the property, tenant, and owner.
- Status transitions are enforced by role and current state.

### Database operations

- Complaint documents are stored in [backend/models/complaint.model.js](backend/models/complaint.model.js)

### Response flow

- The page re-fetches complaints after a status change.

### UI update

- The complaint card updates its badge and action buttons based on the new status.

### Security checks

- Only tenants can create complaints.
- Only property-assigned tenants can create complaints for that property.
- Only the complaint owner can update the complaint.
- Owners can only move to in-progress.
- Tenants can only mark resolved.

### Validation

- The property must exist.
- The tenant must be assigned to that property.
- Status transitions follow defined rules.

### Failure cases

- Wrong property returns 403.
- Already completed complaint returns 400.
- Unauthorized user returns 403.

### Related files

- [backend/controller/complaintController.js](backend/controller/complaintController.js)
- [backend/models/complaint.model.js](backend/models/complaint.model.js)

---

## 2.7 Payment flow

### Objective

Process rent payments securely through Razorpay.

### Business purpose

The application needs a real payment step so rent can move from pending to paid.

### User flow

1. Tenant opens the rent page or home page.
2. Tenant clicks Pay Rent.
3. The frontend loads the Razorpay script.
4. The backend creates a Razorpay order.
5. Razorpay checkout opens.
6. The user completes payment.
7. The frontend sends the payment response to the backend.
8. The backend verifies the signature.
9. The payment record and rent status are updated.
10. The UI navigates to the success page.

### Frontend flow

- [frontend/src/components/tenant/PayRentButton.jsx](frontend/src/components/tenant/PayRentButton.jsx) triggers the payment workflow.
- [frontend/src/hooks/useRazorpay.js](frontend/src/hooks/useRazorpay.js) orchestrates the external checkout.
- [frontend/src/utils/loadRazorpay.js](frontend/src/utils/loadRazorpay.js) attaches the Razorpay script.

### API flow

- POST /api/payment/create-order
- POST /api/payment/verify
- GET /api/payment/history

### Backend flow

- [backend/controller/paymentController.js](backend/controller/paymentController.js) creates the Razorpay order and later verifies the payment.
- The payment record is persisted in [backend/models/payment.model.js](backend/models/payment.model.js)
- Rent status is updated in [backend/models/rent.model.js](backend/models/rent.model.js)

### Database operations

- Payment document created with order ID and status created
- Payment updated to success with payment ID and signature
- Rent record updated to status paid and linked to payment

### Response flow

- The Razorpay callback goes to the frontend handler
- The handler calls verifyPayment
- The backend returns success or failure

### UI update

- The tenant is redirected to the success page
- The payment history page can then reflect payment data

### Security checks

- Tenant-only route
- Signature verification using HMAC-SHA256
- The backend ensures the order exists and the payment request is legitimate

### Validation

- The rent must exist.
- The rent must not already be paid.
- The signature must match the computed signature.

### Failure cases

- Razorpay SDK load error returns an alert
- Invalid signature returns 400
- Missing order/payment data returns failure

### Related files

- [backend/controller/paymentController.js](backend/controller/paymentController.js)
- [backend/config/razorpay.js](backend/config/razorpay.js)
- [frontend/src/hooks/useRazorpay.js](frontend/src/hooks/useRazorpay.js)

---

## 3. SECURITY IMPLEMENTATION

### 3.1 Password hashing

Passwords are hashed in [backend/controller/authController.js](backend/controller/authController.js) using bcrypt before persistence. The User model in [backend/models/user.model.js](backend/models/user.model.js) stores the hash and marks the password field as select: false.

Why it exists: it protects stored credentials even if the database is compromised.

### 3.2 JWT authentication

Login generates a JWT in [backend/utils/token.js](backend/utils/token.js). The token contains userId and role and expires in 30 days.

Why it exists: it allows the backend to recognize the identity of each logged-in request without storing session state in the database.

### 3.3 Token verification

The middleware in [backend/middlewares/authMiddleware.js](backend/middlewares/authMiddleware.js) checks the Authorization header, extracts the bearer token, verifies it with JWT_SECRET, and attaches the decoded user payload to req.user.

Why it exists: it prevents unauthorized access to protected routes.

### 3.4 Authorization middleware

The authorize() middleware in [backend/middlewares/authMiddleware.js](backend/middlewares/authMiddleware.js) checks whether the authenticated user’s role is allowed for the route.

Why it exists: it enforces role-based access control and prevents tenant access to owner-only APIs and vice versa.

### 3.5 Role validation

Role values are limited to tenant and owner in [backend/models/user.model.js](backend/models/user.model.js). The routes explicitly require owner or tenant roles in the route definitions.

Why it exists: it prevents invalid role states and keeps access patterns predictable.

### 3.6 Ownership validation

Property and complaint ownership are validated by comparing the authenticated user ID to the owner or tenant IDs stored in MongoDB documents.

Examples:

- [backend/controller/propertyController.js](backend/controller/propertyController.js)
- [backend/controller/complaintController.js](backend/controller/complaintController.js)

Why it exists: a user should not be able to modify or inspect another owner’s resource.

### 3.7 Property validation

The backend checks that the property exists before acting on it. Tenant assignment also verifies that the tenant exists and is of role tenant.

Why it exists: it prevents invalid data references and ensures business rules are enforced.

### 3.8 Complaint validation

Complaints are restricted to the tenant assigned to that property, and status transitions are constrained by role and current status.

Why it exists: it prevents arbitrary complaint manipulation and keeps the complaint lifecycle consistent.

### 3.9 Payment signature verification

The payment controller uses crypto HMAC-SHA256 to compute a signature from the Razorpay order/payment IDs and compares it to the signature provided by Razorpay. See [backend/controller/paymentController.js](backend/controller/paymentController.js).

Why it exists: it verifies that the payment callback genuinely originates from Razorpay and is not forged.

### 3.10 Environment variables

Sensitive configuration is loaded from [backend/.env](backend/.env) and used in database, JWT, and Razorpay configuration.

Why it exists: it keeps secrets out of source code and allows environment-specific configuration.

### 3.11 Protected routes

Frontend route guards are in [frontend/src/appRoutes/ProtectedRoute.jsx](frontend/src/appRoutes/ProtectedRoute.jsx), [frontend/src/appRoutes/OwnerRoute.jsx](frontend/src/appRoutes/OwnerRoute.jsx), and [frontend/src/appRoutes/TenantRoute.jsx](frontend/src/appRoutes/TenantRoute.jsx).

Why it exists: it prevents unauthorized UI access even before an API call is made.

### 3.12 Input validation

There is minimal validation in the current implementation:

- auth controller checks required fields
- tenant assignment validates username presence
- complaint controller validates property and assignment
- payment controller validates payment signature and rent existence

Why it exists: it prevents obvious bad input and invalid state changes.

### 3.13 Response security

The application mostly returns data in a straightforward fashion; it does not expose passwords in API responses because the password field is not selected in the user model and the login response returns the user object from the database instance where the field was selected with +password in the controller.

Why it exists: to avoid leaking secrets in responses.

### 3.14 Security improvements that could be added

The current implementation is workable, but it could be improved with:

- server-side input validation library such as Joi or express-validator
- refresh token support
- password reset and email verification
- rate limiting and brute-force protection
- HTTPS enforcement in production
- proper error handling without returning raw error messages
- database indexing beyond the current schema-level indexes
- webhook-based payment reconciliation for Razorpay

---

## 4. THIRD-PARTY INTEGRATIONS

### 4.1 Razorpay

Purpose: process rent payments.

Workflow:

1. The frontend calls createOrder.
2. The backend creates a Razorpay order.
3. Razorpay checkout opens in the browser.
4. The frontend sends the callback to the backend.
5. The backend verifies the signature and updates the rent.

Configuration:

- [backend/config/razorpay.js](backend/config/razorpay.js)
- [backend/.env](backend/.env)

Security:

- HMAC-SHA256 signature verification
- Secret key stored in environment variables

Failure handling:

- SDK load failure
- failed verification
- duplicate or already paid rent

Benefits:

- real payment gateway integration

Limitations:

- no webhook, no retry logic, no advanced payment status reconciliation

### 4.2 MongoDB via Mongoose

Purpose: persistence layer for all domain entities.

Workflow:

- The server connects on startup via [backend/config/db.js](backend/config/db.js)
- Models are persisted through Mongoose

Security:

- environment-driven connection string

Benefits:

- relational-style document modeling in a simple app

Limitations:

- no replica set or production tuning in the current implementation

### 4.3 Node Cron

Purpose: generate monthly rent records automatically.

Workflow:

- [backend/cron/rentCron.js](backend/cron/rentCron.js) schedules a monthly job
- [backend/utils/generateMonthlyRent.js](backend/utils/generateMonthlyRent.js) creates missing rent documents for occupied properties

Benefits:

- reduces manual bookkeeping

Limitations:

- it runs on a single server instance assumption and lacks retries or logging depth

---

## 5. FRONTEND ↔ BACKEND COMMUNICATION

### Axios

The shared client in [frontend/src/api/axios.js](frontend/src/api/axios.js) is the single choke point for API communication.

Request flow:

```text
Component
  -> API wrapper module
    -> Axios instance
      -> Authorization header injection
        -> Express route
          -> Controller
            -> Model/DB
              -> Response
                -> Component state update
                  -> UI render
```

### Authentication headers

The Axios interceptor reads the token from local storage and attaches it as a Bearer token. This means all protected requests are automatically authenticated after the user logs in.

### Error handling

Most UI code uses try/catch and surfaces error messages through either alerts or inline error blocks. Examples include:

- [frontend/src/components/auth/LoginForm.jsx](frontend/src/components/auth/LoginForm.jsx)
- [frontend/src/components/property/AddTenantModal.jsx](frontend/src/components/property/AddTenantModal.jsx)
- [frontend/src/hooks/useRazorpay.js](frontend/src/hooks/useRazorpay.js)

### Loading states

Pages such as owner dashboard, tenant complaints, and tenant home use local loading state to prevent rendering incomplete data.

### Protected requests

Owner-only and tenant-only pages call APIs that rely on backend protections. The UI route guards reduce accidental access, but the backend remains the ultimate enforcement point.

---

## 6. DASHBOARD ANALYTICS

### Current month logic

The dashboard uses the current system date to determine month and year in [backend/controller/dashboardController.js](backend/controller/dashboardController.js).

### Revenue calculation

For every rent in the current month for the current owner:

- if status is paid, add the amount to totalReceived
- otherwise add the amount to totalPending

### Property summary

The controller builds a propertyStatus array containing:

- property title/address/city/state
- tenant metadata
- rent amount, due date, status, month, year

### Why these metrics were chosen

These numbers give a simple operational view of the current month’s rent health. They are well suited to a small rental management application where the owner needs quick visibility into cash collection and occupancy status.

---

## 7. COMPLAINT MANAGEMENT

### Complaint lifecycle

The complaint lifecycle is simple and role-driven:

- open -> owner marks in-progress
- in-progress -> tenant marks resolved

### Ownership validation

Complaints are associated with the property owner and the tenant. The controller ensures the tenant is assigned to the property and the owner owns the property.

### Business rules

- Tenants can create complaints only for their assigned property
- Owners see complaints for their properties
- Owners can only move complaints to in-progress
- Tenants can only move complaints to resolved

### Database updates

Status updates happen by saving the complaint model after changing its state.

---

## 8. PAYMENT MODULE

### Architecture

The payment module is split between:

- frontend payment initiation in [frontend/src/hooks/useRazorpay.js](frontend/src/hooks/useRazorpay.js)
- backend order creation and verification in [backend/controller/paymentController.js](backend/controller/paymentController.js)
- persistence in [backend/models/payment.model.js](backend/models/payment.model.js)

### Order creation

The backend creates a Razorpay order using the rent amount in INR and stores the created payment record.

### Gateway interaction

The frontend injects the Razorpay checkout script and opens the gateway.

### Verification

The callback sends order ID, payment ID, and signature. The backend recomputes the signature using the secret key and compares it.

### Database updates

On success, the payment record is updated to success and the rent record is marked paid.

### Why verification is mandatory

Without signature verification, the system could accept forged or tampered payment callbacks. The backend uses the signature as the trust anchor for the gateway response.

---

## 9. COMPLETE DATA FLOW

### Example 1: Tenant payment

```text
Tenant clicks Pay Rent
  -> PayRentButton
    -> useRazorpay hook
      -> loadRazorpay SDK
        -> createOrder API
          -> paymentController.createOrder
            -> Rent lookup
              -> Razorpay order creation
                -> Payment document creation
                  -> response with order + key
                    -> Razorpay checkout opens
                      -> payment callback
                        -> verifyPayment API
                          -> signature check
                            -> Payment update
                              -> Rent update to paid
                                -> success page
```

### Example 2: Owner creates property

```text
Owner submits property form
  -> AddPropertyModal
    -> propertyApi.createProperty
      -> propertyRoutes.create-property
        -> propertyController.createProperty
          -> Property.create
            -> response with property
              -> OwnerPropertiesPage refreshes list
                -> UI renders new property card
```

### Example 3: Tenant submits complaint

```text
Tenant submits complaint
  -> ComplaintFormModal
    -> complaintApi.createComplaint
      -> complaintRoutes.create
        -> complaintController.createComplaint
          -> Property lookup
            -> ownership/assignment validation
              -> Complaint.create
                -> response
                  -> complaints page refreshes
```

---

## 10. USER EXPERIENCE FLOW

### Owner experience

Owners can:

- log in as owner
- create properties
- assign tenants
- view property details
- view owner dashboard
- review complaints and mark them in progress

Their experience is centered on asset management and rent oversight.

### Tenant experience

Tenants can:

- log in as tenant
- view their assigned property
- see current rent and payment status
- pay rent through Razorpay
- view payment history
- submit and track complaints

Their experience is centered on rent visibility and issue reporting.

### Pain points solved

The app solves the core operational problems of a rental business:

- property registration
- tenant assignment
- monthly rent tracking
- rent payment flow
- complaint handling

---

## 11. SCALABILITY ANALYSIS

### Current scalability

The current implementation is appropriate for a small to medium rental management use case. The architecture is simple and maintainable.

### Performance bottlenecks

Likely bottlenecks include:

- lack of pagination for large lists of properties, complaints, and payment history
- dashboard queries for all rents in the current month without additional filtering or aggregation
- no caching layer
- no advanced search or sorting beyond simple retrieval

### Future improvements

- add pagination and filtering
- add database indexes for common query patterns
- cache dashboard analytics
- implement server-side rendering or a more structured state layer if the app grows
- add pagination in property and complaint lists

### Code modularity

The modular structure is already reasonably clean for a small app, but the domain logic is still somewhat concentrated in controllers and component pages.

---

## 12. FEATURE QUALITY REVIEW

### Authentication

Classification: Basic implementation

Why: authentication works and uses bcrypt plus JWT, but the implementation is minimal and lacks refresh tokens, password reset, and stronger validation.

### Property management

Classification: Fully implemented for core flow

Why: owners can create properties and assign tenants, and the app persists the resulting data. Some fields from the frontend form are not persisted by the backend.

### Tenant allocation

Classification: Fully implemented for core flow

Why: the workflow is complete end to end, including ownership validation, occupancy update, and rent initialization.

### Rent management

Classification: Partially implemented

Why: rent records exist and can be paid, but the flow is more basic than a full billing platform. There is no advanced overdue engine or recurring billing management beyond monthly generation.

### Dashboard

Classification: Fully implemented for current-month owner analytics

Why: the owner dashboard works for the current month and uses rent data to render meaningful metrics.

### Complaint management

Classification: Fully implemented for the core workflow

Why: it supports tenant issue reporting and owner/tenant status progression.

### Payment flow

Classification: Fully implemented for the core path

Why: order creation, payment gateway, signature verification, and rent update are all present. It is not yet production-grade due to missing webhook and broader failure handling.

---

## 13. PASS 3 SUMMARY

### Strongest implemented features

- role-based owner/tenant architecture
- property + tenant assignment workflow
- rent generation and payment flow
- complaint lifecycle
- dashboard analytics for the owner

### Most technically impressive implementations

- the Razorpay integration with signature verification
- the role-based route structure and middleware-based access control
- the automatic monthly rent generation via cron

### Security strengths

- bcrypt password hashing
- JWT authentication
- role-based authorization
- ownership checks
- payment signature verification

### Integration strengths

- Clean Axios API layer
- Frontend and backend integration is straightforward and easy to follow
- Razorpay integration is concrete and functional

### Areas for future enhancement

- stronger input validation
- better error handling
- pagination and filtering
- payment webhooks
- richer dashboard and reporting features
- refresh token support and improved auth lifecycle

### Features that would impress interviewers

- end-to-end role-based rental management system
- secure payment flow with gateway verification
- real MongoDB-backed CRUD and relationship modeling
- middleware-based security
- cron-driven rent automation
