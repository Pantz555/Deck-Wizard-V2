// components/CodePreviewTabs.tsx
import React, { useState } from "react";
import { Code, Eye } from "lucide-react";

interface CodePreviewTabsProps {
  children: React.ReactNode;
  previewContent: React.ReactNode;
}

export function CodePreviewTabs({
  children,
  previewContent,
}: CodePreviewTabsProps) {
  const [activeView, setActiveView] = useState<"code" | "preview">("code");

  return (
    <div className="flex flex-col h-full">
      {/* Tab Bar */}
      <div className="flex border-b bg-gray-50">
        <button
          onClick={() => setActiveView("code")}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
            activeView === "code"
              ? "bg-white border-b-2 border-blue-500 text-blue-600"
              : "text-gray-600 hover:text-gray-800 hover:bg-gray-100"
          }`}
        >
          <Code className="h-4 w-4" />
          Code
        </button>
        <button
          onClick={() => setActiveView("preview")}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
            activeView === "preview"
              ? "bg-white border-b-2 border-blue-500 text-blue-600"
              : "text-gray-600 hover:text-gray-800 hover:bg-gray-100"
          }`}
        >
          <Eye className="h-4 w-4" />
          Preview
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        {activeView === "code" ? children : previewContent}
      </div>
    </div>
  );
}
