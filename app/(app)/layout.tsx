"use client";

import type React from "react";
import { NavigationHeader } from "@/components/layout/navigation-header";
import { BreadcrumbNavigation } from "@/components/layout/breadcrumb-navigation";
import { FloatingActionMenu } from "@/components/layout/floating-action-menu";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationHeader />
      <BreadcrumbNavigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <FloatingActionMenu />
    </div>
  );
}
