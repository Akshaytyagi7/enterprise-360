import AppShell from "@/components/layout/appshell";
import type { ReactNode } from "react";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return <AppShell>{children}</AppShell>;
}