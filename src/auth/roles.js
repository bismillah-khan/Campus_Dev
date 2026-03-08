export const ROLE = {
  STUDENT: "Student",
  MENTOR: "Mentor",
  SOCIETY_HEAD: "Society Head",
  ADMIN: "Admin",
};

export const ALL_ROLES = Object.values(ROLE);

export const ROLE_HOME = {
  [ROLE.STUDENT]: "/student/dashboard",
  [ROLE.MENTOR]: "/mentor/dashboard",
  [ROLE.SOCIETY_HEAD]: "/society/dashboard",
  [ROLE.ADMIN]: "/admin/dashboard",
};

export function getRoleHome(role) {
  return ROLE_HOME[role] ?? "/";
}
