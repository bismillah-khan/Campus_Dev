import React from "react";
import { PageTemplate } from "./PageTemplate";

const makePage = (title, scope) =>
  function RolePage() {
    return <PageTemplate title={title} subtitle={`Manage ${title.toLowerCase()} from the portal workspace.`} scope={scope} />;
  };

export const StudentDashboardPage = makePage("Student Dashboard", "Student");
export const StudentProfilePage = makePage("Student Profile", "Student");
export const StudentAttendancePage = makePage("Student Attendance", "Student");
export const StudentGradesPage = makePage("Student Grades", "Student");
export const StudentSocietiesPage = makePage("Student Societies", "Student");
export const StudentMessagesPage = makePage("Student Messages", "Student");
export const StudentSettingsPage = makePage("Student Settings", "Student");

export const MentorDashboardPage = makePage("Mentor Dashboard", "Mentor");
export const MentorStudentsPage = makePage("Mentor Students", "Mentor");
export const MentorCoursesPage = makePage("Mentor Courses", "Mentor");
export const MentorAssignmentsPage = makePage("Mentor Assignments", "Mentor");
export const MentorMessagesPage = makePage("Mentor Messages", "Mentor");

export const SocietyDashboardPage = makePage("Society Dashboard", "Society Head");
export const SocietyMembersPage = makePage("Society Members", "Society Head");
export const SocietyEventsPage = makePage("Society Events", "Society Head");
export const SocietyReportsPage = makePage("Society Reports", "Society Head");

export const AdminDashboardPage = makePage("Admin Dashboard", "Admin");
export const AdminUsersPage = makePage("Admin Users", "Admin");
export const AdminRolesPage = makePage("Admin Roles", "Admin");
export const AdminEventsPage = makePage("Admin Events", "Admin");
export const AdminAnalyticsPage = makePage("Admin Analytics", "Admin");
export const AdminLogsPage = makePage("Admin Logs", "Admin");
