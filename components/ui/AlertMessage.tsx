"use client";

import { useState, useEffect } from "react";
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export type AlertType = "success" | "error" | "warning" | "info";

interface AlertMessageProps {
  type: AlertType;
  title?: string;
  message: string;
  isVisible: boolean;
  onClose?: () => void;
  autoClose?: boolean;
  autoCloseDelay?: number;
  className?: string;
}

const alertStyles = {
  success: {
    container: "bg-green-50 border-green-200 text-green-800",
    icon: CheckCircle,
    iconColor: "text-green-500",
  },
  error: {
    container: "bg-red-50 border-red-200 text-red-800",
    icon: AlertCircle,
    iconColor: "text-red-500",
  },
  warning: {
    container: "bg-yellow-50 border-yellow-200 text-yellow-800",
    icon: AlertTriangle,
    iconColor: "text-yellow-500",
  },
  info: {
    container: "bg-blue-50 border-blue-200 text-blue-800",
    icon: Info,
    iconColor: "text-blue-500",
  },
};

export function AlertMessage({
  type,
  title,
  message,
  isVisible,
  onClose,
  autoClose = true,
  autoCloseDelay = 5000,
  className,
}: AlertMessageProps) {
  const [show, setShow] = useState(isVisible);

  useEffect(() => {
    setShow(isVisible);
  }, [isVisible]);

  useEffect(() => {
    if (show && autoClose && type !== "error") {
      const timer = setTimeout(() => {
        handleClose();
      }, autoCloseDelay);

      return () => clearTimeout(timer);
    }
  }, [show, autoClose, autoCloseDelay, type]);

  const handleClose = () => {
    setShow(false);
    onClose?.();
  };

  if (!show) return null;

  const config = alertStyles[type];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "flex items-start gap-3 p-4 rounded-lg border shadow-sm transition-all duration-300 ease-in-out",
        config.container,
        "animate-in slide-in-from-top-2 fade-in duration-300",
        className
      )}
      role="alert"
    >
      <Icon className={cn("h-5 w-5 mt-0.5 flex-shrink-0", config.iconColor)} />

      <div className="flex-1 min-w-0">
        {title && <h4 className="text-sm font-semibold mb-1">{title}</h4>}
        <p className="text-sm leading-relaxed">{message}</p>
      </div>

      {onClose && (
        <button
          onClick={handleClose}
          className={cn(
            "flex-shrink-0 rounded-md p-1.5 inline-flex transition-colors",
            "hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-offset-2",
            type === "success" && "focus:ring-green-500",
            type === "error" && "focus:ring-red-500",
            type === "warning" && "focus:ring-yellow-500",
            type === "info" && "focus:ring-blue-500"
          )}
          aria-label="Close alert"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

// Convenience components for specific types
export function SuccessAlert(props: Omit<AlertMessageProps, "type">) {
  return <AlertMessage {...props} type="success" />;
}

export function ErrorAlert(props: Omit<AlertMessageProps, "type">) {
  return <AlertMessage {...props} type="error" autoClose={false} />;
}

export function WarningAlert(props: Omit<AlertMessageProps, "type">) {
  return <AlertMessage {...props} type="warning" />;
}

export function InfoAlert(props: Omit<AlertMessageProps, "type">) {
  return <AlertMessage {...props} type="info" />;
}
