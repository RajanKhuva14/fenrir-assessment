"use client";

import { Toaster } from "react-hot-toast";
import { useAppStore } from "../../store/useAppStore";

export default function ToastProvider() {
  const { theme } = useAppStore();

  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3000,
        style: {
          background: theme === "dark" ? "#1E1E1E" : "#fff",
          color: theme === "dark" ? "#fff" : "#0F0F0F",
          border: theme === "dark" ? "1px solid #2A2A2A" : "1px solid #e5e7eb",
          borderRadius: "12px",
          fontSize: "14px",
        },
        success: {
          iconTheme: {
            primary: "#0CC8A8",
            secondary: theme === "dark" ? "#1E1E1E" : "#fff",
          },
        },
      }}
    />
  );
}