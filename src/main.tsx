import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { router } from "./router/router.tsx";
import { store } from "./store/Store.tsx";
import { Provider } from 'react-redux'
import ThemeInitializer from "./layout/ThemeInitializer.tsx";
import { ToastProvider } from "@heroui/toast";
import { HelmetProvider } from "react-helmet-async";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HelmetProvider>
      <Provider store={store}>
        <ThemeInitializer />
        <ToastProvider toastOffset={80} placement="top-right" />
        <RouterProvider router={router} />
      </Provider>
    </HelmetProvider>
  </StrictMode>,
);
