import React from "react";
import clsx from "clsx";
import CircularProgress from "@mui/material/CircularProgress";

export const BUTTON_VARIANTS = {
  PRIMARY: "primary",
  SECONDARY: "secondary",
  OUTLINED: "outlined",
  TEXT: "text",
  DANGER: "danger",
} as const;

export type ButtonVariant =
  (typeof BUTTON_VARIANTS)[keyof typeof BUTTON_VARIANTS];

interface ButtonProps {
  children: React.ReactNode;
  onClick?: (event: React.MouseEvent | React.KeyboardEvent) => void;
  variant?: ButtonVariant;
  className?: string;
  dataTestId?: string;
  disabled?: boolean;
  isLoading?: boolean;
  type?: "button" | "submit" | "reset";
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-blue-700 text-white hover:bg-blue-800 active:bg-blue-900",
  secondary:
    "bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300",
  outlined:
    "bg-transparent text-blue-700 border border-blue-700 hover:bg-blue-50",
  text: "bg-transparent text-blue-700 hover:bg-blue-50 !border-0",
  danger: "bg-red-600 text-white hover:bg-red-700 active:bg-red-800",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg " +
  "text-sm font-medium transition-colors duration-150 select-none " +
  "cursor-pointer border-none outline-none";

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = BUTTON_VARIANTS.PRIMARY,
  className = "",
  dataTestId = "",
  disabled = false,
  isLoading = false,
  type = "button",
  fullWidth = false,
}) => {
  const handlePress = (event: React.MouseEvent | React.KeyboardEvent) => {
    if (disabled || isLoading) {
      return;
    }
    if (
      event.type === "keydown" &&
      (event as React.KeyboardEvent).key !== "Enter"
    ) {
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      type={type}
      onClick={handlePress}
      onKeyDown={handlePress}
      className={clsx(
        BASE_CLASSES,
        VARIANT_CLASSES[variant],
        fullWidth && "w-full",
        (disabled || isLoading) && "opacity-50 cursor-not-allowed",
        className
      )}
      data-testid={dataTestId}
      disabled={disabled || isLoading}
    >
      {isLoading ? (
        <CircularProgress size={16} color="inherit" />
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
