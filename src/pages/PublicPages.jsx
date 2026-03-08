import React, { useMemo, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AuthLayout } from "../layouts";
import { Button, Card } from "../components/ui";
import { ALL_ROLES, getRoleHome } from "../auth/roles";
import { useThemeMode } from "../theme/useThemeMode";
import { login } from "../store/slices/authSlice";

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password) {
  return password.length >= 8;
}

function AnimatedField({
  label,
  type = "text",
  name,
  value,
  onChange,
  error,
  placeholder,
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-campus-text">{label}</span>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-soft border bg-campus-panel/70 px-4 py-2.5 text-sm text-campus-text placeholder:text-campus-muted/80 backdrop-blur-xl transition-all duration-300 ease-smooth focus:-translate-y-0.5 focus:border-campus-accent/70 focus:ring-2 focus:ring-campus-accent/20 focus:outline-none ${error ? "border-campus-danger/80" : "border-campus-border hover:border-campus-accent/45"}`}
      />
      {error ? <span className="mt-1 block text-xs text-campus-danger">{error}</span> : null}
    </label>
  );
}

function RoleSelector({ value, onChange, error }) {
  return (
    <div>
      <p className="mb-1.5 text-sm font-medium text-campus-text">Role Selection</p>
      <div className="grid grid-cols-2 gap-2">
        {ALL_ROLES.map((role) => {
          const active = value === role;
          return (
            <button
              key={role}
              type="button"
              onClick={() => onChange(role)}
              className={`rounded-soft border px-3 py-2 text-left text-sm transition-all duration-300 ease-smooth hover:-translate-y-0.5 ${active ? "border-campus-accent/70 bg-campus-accent/10 text-campus-text shadow-glow" : "border-campus-border bg-campus-panel/60 text-campus-muted hover:border-campus-accent/45"}`}
            >
              {role}
            </button>
          );
        })}
      </div>
      {error ? <span className="mt-1 block text-xs text-campus-danger">{error}</span> : null}
    </div>
  );
}

export function HomePage() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const role = useSelector((state) => state.auth.role);
  const { theme, toggleTheme } = useThemeMode();

  return (
    <div
      className="min-h-screen bg-campus-bg px-4 py-8 text-campus-text"
      style={{ backgroundImage: "var(--campus-grad)" }}
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center justify-between gap-3">
          <h1 className="text-3xl font-semibold">Campus Portal</h1>
          <Button variant="secondary" size="sm" onClick={toggleTheme}>
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </Button>
        </div>
        <Card>
          <p className="text-sm text-campus-muted">
            Secure role-based dashboards for Students, Mentors, Society Heads, and Admins.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {isAuthenticated ? (
              <Link to={getRoleHome(role)}>
                <Button>Go to Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button>Login</Button>
                </Link>
                <Link to="/signup">
                  <Button variant="secondary">Create Account</Button>
                </Link>
              </>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

export function LoginPage() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const currentRole = useSelector((state) => state.auth.role);
  const { theme, toggleTheme } = useThemeMode();
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from;

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "",
  });
  const [touched, setTouched] = useState({});

  const errors = useMemo(() => {
    return {
      email: !form.email
        ? "Email is required."
        : !validateEmail(form.email)
          ? "Enter a valid email address."
          : "",
      password: !form.password
        ? "Password is required."
        : !validatePassword(form.password)
          ? "Password must be at least 8 characters."
          : "",
      role: !form.role ? "Please select a role." : "",
    };
  }, [form]);

  if (isAuthenticated) {
    return <Navigate to={getRoleHome(currentRole)} replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched({ email: true, password: true, role: true });

    if (errors.email || errors.password || errors.role) return;

    const user = {
      id: `usr-${Date.now()}`,
      name: form.email.split("@")[0].replace(/[._-]/g, " "),
      email: form.email,
      role: form.role,
      avatar: "",
    };

    dispatch(login({ user, role: form.role }));
    navigate(typeof from === "string" ? from : getRoleHome(form.role), { replace: true });
  };

  return (
    <AuthLayout
      title="Login"
      subtitle="Access your campus workspace with role-based authorization."
      portalName="Nexus Campus Portal"
      theme={theme}
      onThemeToggle={toggleTheme}
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <AnimatedField
          label="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@campus.edu"
          error={touched.email ? errors.email : ""}
        />
        <AnimatedField
          label="Password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="********"
          error={touched.password ? errors.password : ""}
        />
        <RoleSelector
          value={form.role}
          onChange={(role) => {
            setForm((prev) => ({ ...prev, role }));
            setTouched((prev) => ({ ...prev, role: true }));
          }}
          error={touched.role ? errors.role : ""}
        />
        <Button className="w-full" type="submit">
          Sign In
        </Button>
        <div className="flex justify-between text-xs text-campus-muted">
          <Link className="hover:text-campus-accent" to="/forgot-password">
            Forgot password?
          </Link>
          <Link className="hover:text-campus-accent" to="/signup">
            Create account
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}

export function SignupPage() {
  const { theme, toggleTheme } = useThemeMode();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [touched, setTouched] = useState({});

  const errors = useMemo(
    () => ({
      name: !form.name ? "Full name is required." : "",
      email: !form.email
        ? "Email is required."
        : !validateEmail(form.email)
          ? "Enter a valid email address."
          : "",
      password: !form.password
        ? "Password is required."
        : !validatePassword(form.password)
          ? "Password must be at least 8 characters."
          : "",
    }),
    [form]
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched({ name: true, email: true, password: true });
  };

  return (
    <AuthLayout
      title="Signup"
      subtitle="Create your account with secure credentials."
      portalName="Nexus Campus Portal"
      theme={theme}
      onThemeToggle={toggleTheme}
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <AnimatedField
          label="Full Name"
          name="name"
          value={form.name}
          onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
          placeholder="Ariana Cruz"
          error={touched.name ? errors.name : ""}
        />
        <AnimatedField
          label="Email"
          name="email"
          value={form.email}
          onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
          placeholder="you@campus.edu"
          error={touched.email ? errors.email : ""}
        />
        <AnimatedField
          label="Password"
          name="password"
          type="password"
          value={form.password}
          onChange={(event) =>
            setForm((prev) => ({ ...prev, password: event.target.value }))
          }
          placeholder="********"
          error={touched.password ? errors.password : ""}
        />
        <Button className="w-full" type="submit">
          Create Account
        </Button>
        <p className="text-xs text-campus-muted">
          Already registered?{" "}
          <Link to="/login" className="hover:text-campus-accent">
            Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export function ForgotPasswordPage() {
  const { theme, toggleTheme } = useThemeMode();
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const error = !email ? "Email is required." : !validateEmail(email) ? "Enter a valid email." : "";

  return (
    <AuthLayout
      title="Forgot Password"
      subtitle="Receive a secure reset link in your inbox."
      portalName="Nexus Campus Portal"
      theme={theme}
      onThemeToggle={toggleTheme}
    >
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          setTouched(true);
        }}
      >
        <AnimatedField
          label="Registered Email"
          name="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@campus.edu"
          error={touched ? error : ""}
        />
        <Button className="w-full" type="submit">
          Send Reset Link
        </Button>
        <p className="text-xs text-campus-muted">
          Back to{" "}
          <Link to="/login" className="hover:text-campus-accent">
            Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
