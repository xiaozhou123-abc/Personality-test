import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { ErrorBoundary } from "react-error-boundary";
import App from "./app";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HashRouter basename={import.meta.env.BASE_URL}>
      <ErrorBoundary
        fallbackRender={({ resetErrorBoundary }) => (
          <main className="flex min-h-screen items-center justify-center bg-background p-6 text-center">
            <div>
              <h1 className="text-xl font-semibold">页面加载失败</h1>
              <p className="mt-2 text-sm text-muted-foreground">请刷新页面后重试。</p>
              <button className="mt-5 rounded-md bg-primary px-4 py-2 text-primary-foreground" onClick={resetErrorBoundary}>重新加载</button>
            </div>
          </main>
        )}
      >
        <App />
      </ErrorBoundary>
    </HashRouter>
  </StrictMode>,
);
