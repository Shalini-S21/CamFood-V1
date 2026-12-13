import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProtectedRoute } from './components/routing/ProtectedRoute';

// Layouts
import { StudentLayout, VendorLayout, AdminLayout, AuthLayout } from './layouts/AppLayouts';

// Auth Pages
import { Login } from './pages/auth/Login';
import { StudentRegister } from './pages/auth/StudentRegister';

// Student Pages
import { StudentDashboard } from './pages/student/StudentDashboard';
import { StudentOffersPage } from './pages/student/StudentOffersPage';
import { CanteensPage } from './pages/student/CanteensPage';
import { CanteenMenuPage } from './pages/student/CanteenMenuPage';
import { OrdersPage } from './pages/student/OrdersPage';
import { StudentProfile } from './pages/student/StudentProfile';

// Vendor Pages
import { VendorDashboard } from './pages/vendor/VendorDashboard';
import { VendorQueue } from './pages/vendor/VendorQueue';
import { FoodManagement } from './pages/vendor/FoodManagement';
import { OrderHistory } from './pages/vendor/OrderHistory';
import { AIInsights } from './pages/vendor/AIInsights';
import { VendorProfile } from './pages/vendor/VendorProfile';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { CollegeManager } from './pages/admin/CollegeManager';
// Public Pages
import { LandingPage } from './pages/public/LandingPage';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<LandingPage />} />

          {/* Auth Pages */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<StudentRegister />} />
            <Route path="/vendor/login" element={<Login />} />
            <Route path="/admin/login" element={<Login />} />
          </Route>

          {/* Student Portal Routes (Protected) */}
          <Route
            path="/student"
            element={
              <ProtectedRoute allowedRoles={['STUDENT']}>
                <StudentLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="offers" element={<StudentOffersPage />} />
            <Route path="canteens" element={<CanteensPage />} />
            <Route path="canteens/menu" element={<CanteenMenuPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="profile" element={<StudentProfile />} />
            <Route index element={<Navigate to="dashboard" replace />} />
          </Route>

          {/* Vendor Portal Routes (Protected) */}
          <Route
            path="/vendor"
            element={
              <ProtectedRoute allowedRoles={['VENDOR']}>
                <VendorLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<VendorDashboard />} />
            <Route path="queue" element={<VendorQueue />} />
            <Route path="foods" element={<FoodManagement />} />
            <Route path="history" element={<OrderHistory />} />
            <Route path="ai-insights" element={<AIInsights />} />
            <Route path="profile" element={<VendorProfile />} />
            <Route index element={<Navigate to="dashboard" replace />} />
          </Route>

          {/* Admin Portal Routes (Protected) */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="canteens" element={<CollegeManager />} />
            <Route index element={<Navigate to="dashboard" replace />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
