import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  students: [
    { id: "s-1001", name: "Ariana Cruz", program: "BSCS", semester: 6 },
    { id: "s-1002", name: "Hassan Ali", program: "BBA", semester: 4 },
  ],
  mentors: [
    { id: "m-201", name: "Dr. Sana Ahmed", department: "Computer Science" },
    { id: "m-202", name: "Prof. Bilal Khan", department: "Management Sciences" },
  ],
  courses: [
    { id: "c-301", code: "CS-401", title: "Distributed Systems", creditHours: 3 },
    { id: "c-302", code: "MGT-210", title: "Organizational Behavior", creditHours: 3 },
  ],
  societies: [
    { id: "soc-1", name: "AI Society", head: "Ariana Cruz" },
    { id: "soc-2", name: "Debate Club", head: "Hassan Ali" },
  ],
  events: [
    { id: "e-1", title: "Hackathon 2026", date: "2026-04-15", society: "AI Society" },
    { id: "e-2", title: "Career Fair", date: "2026-05-02", society: "Career Office" },
  ],
  assignments: [
    { id: "a-1", courseId: "c-301", title: "Consensus Algorithms", dueDate: "2026-03-20" },
    { id: "a-2", courseId: "c-302", title: "Case Study Report", dueDate: "2026-03-25" },
  ],
  messages: [
    { id: "msg-1", from: "Dr. Sana Ahmed", to: "Ariana Cruz", text: "Please submit Lab 4 by Friday." },
    { id: "msg-2", from: "Admin Office", to: "All", text: "Portal maintenance at 10:00 PM." },
  ],
  analytics: {
    activeUsers: 1240,
    attendanceRate: 91.3,
    averageGPA: 3.29,
    eventsThisMonth: 12,
  },
};

const dataSlice = createSlice({
  name: "data",
  initialState,
  reducers: {
    setDataState: (_state, action) => action.payload,
    updateAnalytics: (state, action) => {
      state.analytics = { ...state.analytics, ...action.payload };
    },
  },
});

export const { setDataState, updateAnalytics } = dataSlice.actions;
export default dataSlice.reducer;
