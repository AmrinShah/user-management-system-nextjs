import React from "react";
import "./globals.css";
import { ToasterProvider } from "@/components/ToasterProvider";
import { DashboardShell } from "@/components/DashboardShell";

export const metadata = {
  title: "User Management System",
  description: "CRUD User Management with Next.js, Prisma, and SQLite"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-100 antialiased">
        <ToasterProvider />
        <DashboardShell>{children}</DashboardShell>
      </body>
    </html>
  );
}