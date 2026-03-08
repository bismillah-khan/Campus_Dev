import { store } from "./store";
import { login, logout } from "./slices/authSlice";
import { updateProfile } from "./slices/userSlice";
import { addNotification } from "./slices/notificationSlice";
import { updateAnalytics } from "./slices/dataSlice";

export function runExampleDispatches() {
  store.dispatch(
    login({
      user: { id: "u-1001", name: "Ariana Cruz", email: "ariana.cruz@campus.edu" },
      role: "Student",
    })
  );

  store.dispatch(updateProfile({ phone: "+1-555-0199" }));

  store.dispatch(
    addNotification({
      id: "n-2",
      type: "success",
      title: "Login Successful",
      message: "Welcome back to the campus portal.",
      read: false,
      createdAt: new Date().toISOString(),
    })
  );

  store.dispatch(updateAnalytics({ activeUsers: 1305 }));

  store.dispatch(logout());
}