import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./auth";
import { EnvMissing, ErrorBoundary } from "./ErrorScreen";
import { missingEnv } from "./lib/supabase";
import { GlobalStyle } from "./styles";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GlobalStyle />
    <ErrorBoundary>
      {missingEnv ? (
        <EnvMissing />
      ) : (
        <BrowserRouter>
          <AuthProvider>
            <App />
          </AuthProvider>
        </BrowserRouter>
      )}
    </ErrorBoundary>
  </StrictMode>,
);
