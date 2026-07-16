import MyComplaints from "./pages/user/MyComplaints";
import Complaints from "./pages/admin/Complaints";
import RaiseComplaint from "./pages/user/RaiseComplaint";
import Products from "./pages/user/Products";
import UserSupport from "./pages/user/UserSupport";
import UserRewards from "./pages/user/UserRewards";
import Signup from "./pages/auth/Signup";
import ProtectedRoute from "./components/ProtectedRoute";
import UserProfile from "./pages/user/UserProfile";
import UserOrders from "./pages/user/UserOrders";
import UserNotifications from "./pages/user/UserNotifications";
import UserSettings from "./pages/user/UserSettings";
import Home from "./pages/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import UserDashboard from "./pages/user/UserDashboard";

import AdminLogin from "./pages/auth/AdminLogin";
import Login from "./pages/auth/Login";

import Dashboard from "./pages/admin/Dashboard";
import Customers from "./pages/admin/Customers";
import Leads from "./pages/admin/Leads";
import Sales from "./pages/admin/Sales";
import Support from "./pages/admin/Support";
import Reports from "./pages/admin/Reports";
import Communications from "./pages/admin/Communications";
import Profile from "./pages/admin/Profile";
import Settings from "./pages/admin/Settings";
import UserFeedback from "./pages/user/UserFeedback";
import AdminFeedback from "./pages/admin/AdminFeedback";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
    path="/my-complaints"
    element={<MyComplaints />}
/>
        <Route path="/complaints" element={<Complaints />} />
        <Route
    path="/raise-complaint"
    element={<RaiseComplaint />}
/>
        <Route path="/products" element={<Products />} />
        <Route path="/user-support" element={<UserSupport />} />

<Route path="/user-rewards" element={<UserRewards />} />
        <Route path="/user-profile" element={<UserProfile />} />
<Route path="/signup" element={<Signup />} />
<Route path="/user-orders" element={<UserOrders />} />

<Route path="/user-notifications" element={<UserNotifications />} />

<Route path="/user-settings" element={<UserSettings />} />
        <Route path="/" element={<Home />} />
<Route path="/login" element={<Login />} />
        <Route path="/adminlogin" element={<AdminLogin />} />

        <Route
  path="/dashboard"
  element={
    <ProtectedRoute allowedRole="admin">
      <Dashboard />
    </ProtectedRoute>
  }
/>
        <Route path="/customers" element={<Customers />} />
        <Route path="/leads" element={<Leads />} />
        <Route path="/sales" element={<Sales />} />
        <Route path="/support" element={<Support />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/communications" element={<Communications />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/admin-feedback" element={<AdminFeedback />} />
        <Route path="/user-feedback" element={<UserFeedback />} />

        <Route
  path="/user-dashboard"
  element={
    <ProtectedRoute allowedRole="user">
      <UserDashboard />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;