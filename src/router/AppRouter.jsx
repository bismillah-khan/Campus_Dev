import React from "react";
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { DashboardLayout } from "../layouts";
import { ROLE, getRoleHome } from "../auth/roles";
import { useThemeMode } from "../theme/useThemeMode";
import { ProtectedRoute } from "../routes/ProtectedRoute";
import { RoleBasedRoute } from "../routes/RoleBasedRoute";
import { logout } from "../store/slices/authSlice";
import {
  ForgotPasswordPage,
  HomePage,
  LoginPage,
  SignupPage,
} from "../pages/PublicPages";
import {
  AdminAnalyticsPage,
  AdminDashboardPage,
  AdminEventsPage,
  AdminLogsPage,
  AdminRolesPage,
  AdminUsersPage,
  MentorAssignmentsPage,
  MentorCoursesPage,
  MentorDashboardPage,
  MentorMessagesPage,
  MentorStudentsPage,
  SocietyDashboardPage,
  SocietyEventsPage,
  SocietyMembersPage,
  SocietyReportsPage,
  StudentAttendancePage,
  StudentDashboardPage,
  StudentGradesPage,
  StudentMessagesPage,
  StudentProfilePage,
  StudentSettingsPage,
  StudentSocietiesPage,
} from "../pages/RolePages";
import { NotFoundPage } from "../pages/NotFoundPage";

function DashboardRouteLayout({ role }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useThemeMode();

  return (
    <DashboardLayout
      role={role}
      userName={user?.name ?? `${role} User`}
      userAvatar={user?.avatar}
      notifications={4}
      portalName="Nexus Campus Portal"
      theme={theme}
      onThemeToggle={toggleTheme}
      onLogout={() => {
        dispatch(logout());
        navigate("/login", { replace: true });
      }}
      currentPath={location.pathname}
      onNavigatePath={(path) => navigate(path)}
    >
      <Outlet />
    </DashboardLayout>
  );
}

function RootRedirect() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const user = useSelector((state) => state.auth.user);
  return <Navigate to={isAuthenticated ? getRoleHome(user.role) : "/login"} replace />;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/app" element={<RootRedirect />} />

          <Route element={<RoleBasedRoute allowedRoles={[ROLE.STUDENT]} />}>
            <Route path="/student" element={<DashboardRouteLayout role={ROLE.STUDENT} />}>
              <Route path="dashboard" element={<StudentDashboardPage />} />
              <Route path="profile" element={<StudentProfilePage />} />
              <Route path="attendance" element={<StudentAttendancePage />} />
              <Route path="grades" element={<StudentGradesPage />} />
              <Route path="societies" element={<StudentSocietiesPage />} />
              <Route path="messages" element={<StudentMessagesPage />} />
              <Route path="settings" element={<StudentSettingsPage />} />
            </Route>
          </Route>

          <Route element={<RoleBasedRoute allowedRoles={[ROLE.MENTOR]} />}>
            <Route path="/mentor" element={<DashboardRouteLayout role={ROLE.MENTOR} />}>
              <Route path="dashboard" element={<MentorDashboardPage />} />
              <Route path="students" element={<MentorStudentsPage />} />
              <Route path="courses" element={<MentorCoursesPage />} />
              <Route path="assignments" element={<MentorAssignmentsPage />} />
              <Route path="messages" element={<MentorMessagesPage />} />
            </Route>
          </Route>

          <Route element={<RoleBasedRoute allowedRoles={[ROLE.SOCIETY_HEAD]} />}>
            <Route path="/society" element={<DashboardRouteLayout role={ROLE.SOCIETY_HEAD} />}>
              <Route path="dashboard" element={<SocietyDashboardPage />} />
              <Route path="members" element={<SocietyMembersPage />} />
              <Route path="events" element={<SocietyEventsPage />} />
              <Route path="reports" element={<SocietyReportsPage />} />
            </Route>
          </Route>

          <Route element={<RoleBasedRoute allowedRoles={[ROLE.ADMIN]} />}>
            <Route path="/admin" element={<DashboardRouteLayout role={ROLE.ADMIN} />}>
              <Route path="dashboard" element={<AdminDashboardPage />} />
              <Route path="users" element={<AdminUsersPage />} />
              <Route path="roles" element={<AdminRolesPage />} />
              <Route path="events" element={<AdminEventsPage />} />
              <Route path="analytics" element={<AdminAnalyticsPage />} />
              <Route path="logs" element={<AdminLogsPage />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
