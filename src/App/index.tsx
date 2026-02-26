import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import { AuthProvider, useAuth } from "../contexts/AuthContext";
import MaterialUiProvider from "./MaterialUiProvider";
import { ROUTES } from "../views/routes";
import LoginView from "../views/login/LoginView";
import TimesheetsView from "../views/timesheets/TimesheetsView";
import WeeklyTimesheetView from "../views/weeklyTimesheet/WeeklyTimesheetView";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";

const ProtectedLayout: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        height="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return <Outlet />;
};

const PublicLayout: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        height="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  if (isAuthenticated) {
    return <Navigate to={ROUTES.TIMESHEETS} replace />;
  }

  return <Outlet />;
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path={ROUTES.LOGIN} element={<LoginView />} />
      </Route>
      <Route element={<ProtectedLayout />}>
        <Route path={ROUTES.TIMESHEETS} element={<TimesheetsView />} />
        <Route
          path={ROUTES.TIMESHEET_DETAIL}
          element={<WeeklyTimesheetView />}
        />
      </Route>
      <Route path="*" element={<Navigate to={ROUTES.LOGIN} replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <MaterialUiProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </MaterialUiProvider>
    </BrowserRouter>
  );
};

export default App;
