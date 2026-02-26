import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { ROUTES } from "../routes";
import LoginBrandingPanel from "./components/LoginBrandingPanel";
import LoginForm from "./components/LoginForm";

const LoginView: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (
    email: string,
    password: string,
    rememberMe: boolean
  ) => {
    setIsLoading(true);
    setError(null);
    try {
      await login({ email, password, rememberMe });
      navigate(ROUTES.TIMESHEETS);
    } catch {
      setError(
        "Invalid email or password. Try: alex@example.com / password123"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full">
      <LoginBrandingPanel />
      <LoginForm
        error={error}
        onError={setError}
        isLoading={isLoading}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default LoginView;
