import { Suspense } from "react";
import { Outlet } from "react-router";
import { usePageChange } from "../hooks/usePageChange";
import { Footer } from "./Footer";
import { Header } from "./Header";

export const Layout = () => {
  usePageChange();
  return (
    <div className="d-flex flex-column min-vh-100">
      <a href="#main" className="visually-hidden-focusable p-3">Skip to main content</a>
      <Header />
      <main id="main" tabIndex={-1} className="flex-grow-1 tw:outline-none">
        <Suspense
          fallback={
            <div className="d-flex justify-content-center py-5 tw:min-h-screen">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading</span>
              </div>
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};
