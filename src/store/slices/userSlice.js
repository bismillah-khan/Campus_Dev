import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  profile: {
    id: "u-1001",
    name: "Ariana Cruz",
    email: "ariana.cruz@campus.edu",
    phone: "+1-555-0108",
    avatar: "",
    department: "Computer Science",
  },
  preferences: {
    theme: "dark",
    language: "en",
    timezone: "Asia/Karachi",
  },
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateProfile: (state, action) => {
      state.profile = { ...state.profile, ...action.payload };
    },
    updatePreferences: (state, action) => {
      state.preferences = { ...state.preferences, ...action.payload };
    },
    resetUserState: () => initialState,
  },
});

export const { updateProfile, updatePreferences, resetUserState } = userSlice.actions;
export default userSlice.reducer;
