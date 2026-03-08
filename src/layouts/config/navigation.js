export const roles = ["Student", "Mentor", "Society Head", "Admin"];

const roleMenus = {
  Student: [
    {
      section: "Student",
      items: [
        { key: "student-dashboard", label: "Dashboard", href: "/student/dashboard" },
        { key: "student-profile", label: "Profile", href: "/student/profile" },
        { key: "student-attendance", label: "Attendance", href: "/student/attendance" },
        { key: "student-grades", label: "Grades", href: "/student/grades" },
        { key: "student-societies", label: "Societies", href: "/student/societies" },
        { key: "student-messages", label: "Messages", href: "/student/messages" },
        { key: "student-settings", label: "Settings", href: "/student/settings" },
      ],
    },
  ],
  Mentor: [
    {
      section: "Mentor",
      items: [
        { key: "mentor-dashboard", label: "Dashboard", href: "/mentor/dashboard" },
        { key: "mentor-students", label: "Students", href: "/mentor/students" },
        { key: "mentor-courses", label: "Courses", href: "/mentor/courses" },
        { key: "mentor-assignments", label: "Assignments", href: "/mentor/assignments" },
        { key: "mentor-messages", label: "Messages", href: "/mentor/messages" },
      ],
    },
  ],
  "Society Head": [
    {
      section: "Society",
      items: [
        { key: "society-dashboard", label: "Dashboard", href: "/society/dashboard" },
        { key: "society-members", label: "Members", href: "/society/members" },
        { key: "society-events", label: "Events", href: "/society/events" },
        { key: "society-reports", label: "Reports", href: "/society/reports" },
      ],
    },
  ],
  Admin: [
    {
      section: "Admin",
      items: [
        { key: "admin-dashboard", label: "Dashboard", href: "/admin/dashboard" },
        { key: "admin-users", label: "Users", href: "/admin/users" },
        { key: "admin-roles", label: "Roles", href: "/admin/roles" },
        { key: "admin-events", label: "Events", href: "/admin/events" },
        { key: "admin-analytics", label: "Analytics", href: "/admin/analytics" },
        { key: "admin-logs", label: "Logs", href: "/admin/logs" },
      ],
    },
  ],
};

export function getRoleMenu(role) {
  return roleMenus[role] ?? [];
}
