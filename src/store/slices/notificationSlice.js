import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [
    {
      id: "n-1",
      type: "info",
      title: "Welcome",
      message: "Campus portal is now active.",
      read: false,
      createdAt: "2026-03-08T09:00:00Z",
    },
  ],
  unreadCount: 1,
};

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    addNotification: (state, action) => {
      state.items.unshift(action.payload);
      if (!action.payload.read) state.unreadCount += 1;
    },
    markAsRead: (state, action) => {
      const target = state.items.find((item) => item.id === action.payload);
      if (target && !target.read) {
        target.read = true;
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    },
    markAllAsRead: (state) => {
      state.items = state.items.map((item) => ({ ...item, read: true }));
      state.unreadCount = 0;
    },
    removeNotification: (state, action) => {
      const target = state.items.find((item) => item.id === action.payload);
      if (target && !target.read) {
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearNotifications: () => ({ items: [], unreadCount: 0 }),
  },
});

export const {
  addNotification,
  markAsRead,
  markAllAsRead,
  removeNotification,
  clearNotifications,
} = notificationSlice.actions;

export default notificationSlice.reducer;
