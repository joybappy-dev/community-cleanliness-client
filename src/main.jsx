import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import router from "./routes/router";
import AuthProvider from "./components/AuthProvider";
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
    <Toaster
      position="bottom-left"
      toastOptions={{
        duration: 3000,
        className: "bg-base-100 text-base-content",
        style: {
          padding: "16px",
          borderRadius: "0.5rem",
        },

        success: {
          className: "bg-success text-white",
          iconTheme: {
            primary: "#16a34a",
            secondary: "white",
          },
        },

        error: {
          className: "bg-error text-white",
          iconTheme: {
            primary: "#dc2626",
            secondary: "white",
          },
        },
      }}
    />
  </StrictMode>
);
