import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { MantineProvider } from "@mantine/core";
import '@mantine/core/styles.css';
import DataProvider from "./context/DataProvider.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <DataProvider>
        <MantineProvider>
          <App />
        </MantineProvider>
      </DataProvider>
    </AuthProvider>
  </StrictMode>
);
