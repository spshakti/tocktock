import React from "react";
import { useNavigate } from "react-router-dom";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Divider from "@mui/material/Divider";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LogoutIcon from "@mui/icons-material/Logout";
import { useAuth } from "../../contexts/AuthContext";
import { ROUTES } from "../../views/routes";

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    handleMenuClose();
    await logout();
    navigate(ROUTES.LOGIN);
  };

  return (
    <header className="flex items-center justify-between px-6 h-[60px] bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Left: Brand + Nav */}
      <div className="flex items-center gap-5">
        <span
          className="text-xl font-bold text-gray-900 tracking-tight cursor-pointer select-none"
          onClick={() => navigate(ROUTES.TIMESHEETS)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter") navigate(ROUTES.TIMESHEETS);
          }}
        >
          ticktock
        </span>

        <span
          className="text-sm text-gray-500 cursor-pointer hover:text-gray-800 transition-colors select-none"
          onClick={() => navigate(ROUTES.TIMESHEETS)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter") navigate(ROUTES.TIMESHEETS);
          }}
        >
          Timesheets
        </span>
      </div>

      {/* Right: User name + dropdown */}
      <button
        onClick={handleMenuOpen}
        className="flex items-center gap-1 bg-transparent border-none cursor-pointer py-1 px-2 rounded-md hover:bg-gray-50 transition-colors"
        style={{ fontFamily: "inherit" }}
      >
        <span className="text-sm text-gray-700 font-medium">
          {user?.name ?? "User"}
        </span>
        <KeyboardArrowDownIcon sx={{ fontSize: 18, color: "#6B7280" }} />
      </button>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        PaperProps={{
          elevation: 2,
          sx: {
            mt: 1,
            minWidth: 200,
            borderRadius: "10px",
            border: "1px solid #E5E7EB",
          },
        }}
      >
        <div className="px-4 py-3">
          <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
          <p className="text-xs text-gray-500">{user?.email}</p>
        </div>
        <Divider />
        <MenuItem onClick={handleLogout} sx={{ gap: 1, color: "#DC2626" }}>
          <LogoutIcon fontSize="small" />
          <span className="text-sm">Sign out</span>
        </MenuItem>
      </Menu>
    </header>
  );
};

export default Header;
