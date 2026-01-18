import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import Hoc from "./Hoc";

const DashboardLayout: React.FC = () => {
  return (
    <Hoc>
      <div className="h-screen flex bg-[rgb(var(--color-bg))]">
        {/* Sidebar */}
        <Sidebar />

        {/* Right Section */}
        <div className="flex-1 flex flex-col min-h-0">
          <Header />

          {/* Main Content */}
          <main className="flex-1 p-6 overflow-y-auto">
            <div className="p-6">
              <Outlet />
            </div>
          </main>

          {/* Footer */}
          <footer
            className="
            h-12 flex items-center justify-center
            text-sm text-[rgb(var(--color-muted))]
            border-t border-[rgb(var(--color-border))]
            bg-[rgb(var(--color-surface))]
          "
          >
            © 2026 Your App. All rights reserved.
          </footer>
        </div>
      </div>
    </Hoc>
  );
};

export default DashboardLayout;
