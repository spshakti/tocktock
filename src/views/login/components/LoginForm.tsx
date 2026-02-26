import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Alert from "@mui/material/Alert";
import Button, { BUTTON_VARIANTS } from "../../../atoms/Button";

interface FormState {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginFormProps {
  error: string | null;
  onError: (msg: string | null) => void;
  isLoading: boolean;
  onSubmit: (email: string, password: string, rememberMe: boolean) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({
  error,
  onError,
  isLoading,
  onSubmit,
}) => {
  const [form, setForm] = useState<FormState>({
    email: "",
    password: "",
    rememberMe: false,
  });

  const handleChange =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value =
        field === "rememberMe" ? e.target.checked : e.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      onError(null);
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      onError("Please enter your email and password.");
      return;
    }
    onSubmit(form.email, form.password, form.rememberMe);
  };

  return (
    <div className="w-full md:w-[480px] flex items-center justify-center p-10 bg-white shadow-[-8px_0_40px_rgba(0,0,0,0.06)]">
      <div className="w-full max-w-sm">
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            Welcome back
          </h2>
          <p className="text-sm text-gray-500">
            Sign in to your account to continue
          </p>
        </div>

        {error && (
          <Alert severity="error" className="!mb-5 !rounded-lg">
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-700">Email</label>
            <TextField
              type="email"
              placeholder="name@example.com"
              value={form.email}
              onChange={handleChange("email")}
              autoComplete="email"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-700">
              Password
            </label>
            <TextField
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange("password")}
              autoComplete="current-password"
              required
            />
          </div>

          <FormControlLabel
            className="-ml-1"
            control={
              <Checkbox
                checked={form.rememberMe}
                onChange={handleChange("rememberMe")}
                size="small"
                sx={{
                  color: "#9CA3AF",
                  "&.Mui-checked": { color: "#1565C0" },
                }}
              />
            }
            label={
              <span className="text-sm text-gray-500">Remember me</span>
            }
          />

          <Button
            variant={BUTTON_VARIANTS.PRIMARY}
            type="submit"
            isLoading={isLoading}
            fullWidth
            className="!py-2.5 !text-[15px] mt-1"
          >
            Sign In
          </Button>
        </form>

        <p className="text-xs text-center text-gray-400 mt-5">
          Demo: alex@example.com / password123
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
