import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";

// User Pages
import Home from "./pages/Home";
import FindMentor from "./pages/FindMentor";
import MentorProfile from "./pages/MentorProfile";
import BookingPage from "./pages/BookingPage";
import BecomeMentor from "./pages/BecomeMentor";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import UserDashboard from "./pages/UserDashboard";
import MentorDashboard from "./pages/MentorDashboard";
import NotFound from "./pages/NotFound";

// Protected Routes
import ProtectedRoute from "./routes/ProtectedRoute";
import MentorProtectedRoute from "./routes/MentorProtectedRoute";

// Admin pages + components
import AdminLogin from "./admin/AdminLogin.jsx";
import AdminProtectedRoute from "./admin/AdminProtectedRoute.jsx";
import AdminLayout from "./admin/AdminLayout.jsx";

import AdminDashboard from "./admin/pages/AdminDashboard.jsx";
import AdminUsers from "./admin/pages/AdminUsers.jsx";
import AdminMentors from "./admin/pages/AdminMentors.jsx";
import AdminRequests from "./admin/pages/AdminRequests.jsx";
import AdminBookings from "./admin/pages/AdminBookings.jsx";
import AdminReports from "./admin/pages/AdminReports.jsx";
import AdminAnalytics from "./admin/pages/AdminAnalytics.jsx";
import AdminSettings from "./admin/pages/AdminSettings.jsx";



function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* -------------------------------------------------- */}
        {/* USER ROUTES (Layout applied) */}
        {/* -------------------------------------------------- */}
        <Route element={<Layout />}>

          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/find-mentor" element={<FindMentor />} />
          <Route path="/mentor/:id" element={<MentorProfile />} />
          <Route path="/become-mentor" element={<BecomeMentor />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected */}
          <Route
            path="/booking/:mentorId"
            element={
              <ProtectedRoute>
                <BookingPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <UserDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/mentor-dashboard"
            element={
              <MentorProtectedRoute>
                <MentorDashboard />
              </MentorProtectedRoute>
            }
          />

          {/* 404 for user */}
          <Route path="*" element={<NotFound />} />

        </Route> {/* 🔥 USER LAYOUT ENDS HERE — ADMIN MUST BE OUTSIDE */}

        {/* -------------------------------------------------- */}
        {/* ADMIN ROUTES — NO USER LAYOUT HERE */}
        {/* -------------------------------------------------- */}

        {/* Admin login (public) */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Admin protected routes */}
        <Route element={<AdminProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>

            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="mentors" element={<AdminMentors />} />
            <Route path="mentor-requests" element={<AdminRequests />} />
            <Route path="bookings" element={<AdminBookings />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="settings" element={<AdminSettings />} />

          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
