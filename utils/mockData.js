export const students = [
  {
    id: "stu-1001",
    name: "Ariana Cruz",
    email: "ariana.cruz@campus.edu",
    program: "BS Computer Science",
    semester: 6,
    section: "CS-6A",
    mentorId: "men-2001",
    societyIds: ["soc-3001", "soc-3003"],
  },
  {
    id: "stu-1002",
    name: "Hassan Ali",
    email: "hassan.ali@campus.edu",
    program: "BBA",
    semester: 4,
    section: "BBA-4B",
    mentorId: "men-2002",
    societyIds: ["soc-3002"],
  },
  {
    id: "stu-1003",
    name: "Zara Ahmed",
    email: "zara.ahmed@campus.edu",
    program: "BS Software Engineering",
    semester: 8,
    section: "SE-8A",
    mentorId: "men-2001",
    societyIds: ["soc-3001"],
  },
];

export const mentors = [
  {
    id: "men-2001",
    name: "Dr. Sana Ahmed",
    email: "sana.ahmed@campus.edu",
    department: "Computer Science",
    office: "Block C - 214",
    adviseeIds: ["stu-1001", "stu-1003"],
  },
  {
    id: "men-2002",
    name: "Prof. Bilal Khan",
    email: "bilal.khan@campus.edu",
    department: "Business Administration",
    office: "Block A - 112",
    adviseeIds: ["stu-1002"],
  },
];

export const courses = [
  {
    id: "crs-4001",
    code: "CS-401",
    title: "Distributed Systems",
    creditHours: 3,
    mentorId: "men-2001",
    enrolledStudentIds: ["stu-1001", "stu-1003"],
  },
  {
    id: "crs-4002",
    code: "MGT-210",
    title: "Organizational Behavior",
    creditHours: 3,
    mentorId: "men-2002",
    enrolledStudentIds: ["stu-1002"],
  },
  {
    id: "crs-4003",
    code: "SE-499",
    title: "Capstone Project",
    creditHours: 4,
    mentorId: "men-2001",
    enrolledStudentIds: ["stu-1001", "stu-1003"],
  },
];

export const assignments = [
  {
    id: "asg-5001",
    courseId: "crs-4001",
    title: "Raft Consensus Implementation",
    dueDate: "2026-03-20",
    totalMarks: 100,
    submissions: [
      { studentId: "stu-1001", submittedAt: "2026-03-18T12:40:00Z", marks: 88 },
      { studentId: "stu-1003", submittedAt: "2026-03-19T09:20:00Z", marks: 93 },
    ],
  },
  {
    id: "asg-5002",
    courseId: "crs-4002",
    title: "Leadership Case Study",
    dueDate: "2026-03-25",
    totalMarks: 50,
    submissions: [
      { studentId: "stu-1002", submittedAt: "2026-03-23T10:15:00Z", marks: 41 },
    ],
  },
];

export const attendance = [
  {
    studentId: "stu-1001",
    courseId: "crs-4001",
    totalClasses: 24,
    attended: 22,
    percentage: 91.67,
  },
  {
    studentId: "stu-1002",
    courseId: "crs-4002",
    totalClasses: 24,
    attended: 20,
    percentage: 83.33,
  },
  {
    studentId: "stu-1003",
    courseId: "crs-4003",
    totalClasses: 18,
    attended: 17,
    percentage: 94.44,
  },
];

export const grades = [
  {
    studentId: "stu-1001",
    courseId: "crs-4001",
    internal: 27,
    midterm: 24,
    final: 41,
    total: 92,
    letter: "A",
    gpaPoints: 4.0,
  },
  {
    studentId: "stu-1002",
    courseId: "crs-4002",
    internal: 22,
    midterm: 19,
    final: 34,
    total: 75,
    letter: "B",
    gpaPoints: 3.0,
  },
  {
    studentId: "stu-1003",
    courseId: "crs-4003",
    internal: 29,
    midterm: 26,
    final: 39,
    total: 94,
    letter: "A",
    gpaPoints: 4.0,
  },
];

export const societies = [
  {
    id: "soc-3001",
    name: "AI Society",
    headStudentId: "stu-1001",
    memberCount: 74,
    focus: "Machine Learning and Research",
  },
  {
    id: "soc-3002",
    name: "Debate Club",
    headStudentId: "stu-1002",
    memberCount: 48,
    focus: "Public Speaking and Debates",
  },
  {
    id: "soc-3003",
    name: "Robotics Forum",
    headStudentId: "stu-1003",
    memberCount: 39,
    focus: "Hardware Prototyping and Automation",
  },
];

export const events = [
  {
    id: "evt-6001",
    title: "Campus Hackathon 2026",
    societyId: "soc-3001",
    date: "2026-04-15",
    venue: "Innovation Arena",
    participants: 220,
    status: "scheduled",
  },
  {
    id: "evt-6002",
    title: "Inter-College Debate Championship",
    societyId: "soc-3002",
    date: "2026-04-22",
    venue: "Main Auditorium",
    participants: 120,
    status: "scheduled",
  },
  {
    id: "evt-6003",
    title: "Autonomous Bot Expo",
    societyId: "soc-3003",
    date: "2026-05-06",
    venue: "Engineering Lab Complex",
    participants: 90,
    status: "planning",
  },
];

export const messages = [
  {
    id: "msg-7001",
    threadId: "thr-1",
    fromUserId: "men-2001",
    toUserId: "stu-1001",
    subject: "Capstone Review",
    body: "Please share your milestone-2 draft before Friday evening.",
    sentAt: "2026-03-08T08:10:00Z",
    read: false,
  },
  {
    id: "msg-7002",
    threadId: "thr-2",
    fromUserId: "admin-1",
    toUserId: "all",
    subject: "Portal Maintenance",
    body: "The portal will be under maintenance at 10:00 PM tonight.",
    sentAt: "2026-03-08T09:00:00Z",
    read: true,
  },
  {
    id: "msg-7003",
    threadId: "thr-1",
    fromUserId: "stu-1001",
    toUserId: "men-2001",
    subject: "Re: Capstone Review",
    body: "Sure, I will upload it by 6 PM.",
    sentAt: "2026-03-08T09:18:00Z",
    read: true,
  },
];

export const analytics = {
  kpis: {
    totalStudents: 3120,
    totalMentors: 214,
    activeSocieties: 28,
    eventsThisMonth: 12,
    attendanceRate: 89.7,
    averageGPA: 3.24,
  },
  engagement: {
    dailyActiveUsers: [920, 1012, 995, 1084, 1132, 1048, 976],
    weeklyMessages: 1840,
    assignmentSubmissionRate: 93.5,
  },
  trafficByRole: {
    Student: 72,
    Mentor: 16,
    "Society Head": 7,
    Admin: 5,
  },
};

export const mockData = {
  students,
  mentors,
  courses,
  assignments,
  attendance,
  grades,
  societies,
  events,
  messages,
  analytics,
};

export default mockData;
