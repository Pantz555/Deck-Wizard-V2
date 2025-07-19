"use client";

import type React from "react";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "sonner";

// In a real app, you would import and wrap other providers here, for example:
// import { AuthProvider } from '@/context/auth-context';
// import { ProjectProvider } from '@/context/project-context';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <TooltipProvider>
        {/* <AuthProvider> */}
        {/*   <ProjectProvider> */}

        {children}
        {/*   </ProjectProvider> */}
        {/* </AuthProvider> */}
        <Toaster position="bottom-right" richColors />
      </TooltipProvider>
    </ThemeProvider>
  );
}
