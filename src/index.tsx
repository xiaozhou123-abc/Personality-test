import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ErrorBoundary } from "react-error-boundary";
import { AppContainer, ErrorRender } from "@lark-apaas/client-toolkit-lite";
import App from "./app";
import "./index.css";

// The platform template may leave the basename placeholder unresolved when
// the app is deployed as a standalone Vite site.
const platformWindow =
  typeof window !== "undefined"
    ? (window as Window & { __BASENAME__?: unknown })
    : undefined;
const configuredBasePath =
  typeof platformWindow?.__BASENAME__ === "string"
    ? platformWindow.__BASENAME__
    : "/";
const basename =
  configuredBasePath.includes("{{") || configuredBasePath.includes("}}")
    ? "/"
    : configuredBasePath || "/";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <AppContainer>
        <ErrorBoundary
          fallbackRender={({ error, resetErrorBoundary }) => (
            <ErrorRender error={error} resetErrorBoundary={resetErrorBoundary} />
          )}
        >
          <App />
        </ErrorBoundary>
      </AppContainer>
    </BrowserRouter>
  </StrictMode>,
);
