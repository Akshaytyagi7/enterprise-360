import type { ReactNode } from "react";
import Sidebar from "./sidebar";
import Header from "./header";

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children } : AppShellProps) {
    return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <Header />

        {/* Page content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}