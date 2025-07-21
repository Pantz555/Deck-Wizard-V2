import React from "react";
import { FileText as FileIcon, FileCode } from "lucide-react";
import { CodeViewer } from "@/components/CodeViewer";

interface CodePreviewAreaProps {
  hasCode: boolean;
  activeTab: string | null;
  fileMap: { [filename: string]: string };
  onCodeChange?: (filePath: string) => (value: string | undefined) => void;
  onCodeSave?: (filePath: string) => (value: string) => Promise<void>;
  getCurrentCode?: (filePath: string) => string;
  readOnly?: boolean;
}

export function CodePreviewArea({
  hasCode,
  activeTab,
  fileMap,
  onCodeChange,
  onCodeSave,
  getCurrentCode,
  readOnly = true,
}: CodePreviewAreaProps) {
  // Defensive: parse fileMap if it's a string
  let safeFileMap = fileMap;
  if (typeof fileMap === "string") {
    try {
      safeFileMap = JSON.parse(fileMap);
    } catch {
      safeFileMap = {};
    }
  }

  console.log("filemap111111111111111111  :", fileMap);
  console.log("filemap:", safeFileMap);

  const getLanguage = (fileName: string) => {
    if (fileName.endsWith(".js") || fileName.endsWith(".jsx"))
      return "javascript";
    if (fileName.endsWith(".ts") || fileName.endsWith(".tsx"))
      return "typescript";
    if (fileName.endsWith(".json")) return "json";
    if (fileName.endsWith(".css")) return "css";
    if (fileName.endsWith(".html")) return "html";
    if (fileName.endsWith(".md")) return "markdown";
    return "plaintext";
  };

  if (!hasCode) {
    return (
      <div className="flex items-center justify-center h-full bg-gray-50">
        <div className="text-center text-gray-500">
          <FileIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg font-medium">No files generated yet</p>
          <p className="text-sm">
            Start by describing your website to generate code
          </p>
        </div>
      </div>
    );
  }

  // Get the current code for the active tab
  const codeToShow = getCurrentCode
    ? getCurrentCode(activeTab || "")
    : safeFileMap[activeTab || ""];

  if (!activeTab || !codeToShow) {
    return (
      <div className="flex items-center justify-center h-full bg-gray-50">
        <div className="text-center text-gray-500">
          <FileCode className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg font-medium">Select a file to view</p>
          <p className="text-sm">
            Choose a file from the explorer to see its contents
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full">
      <CodeViewer
        code={codeToShow}
        language={getLanguage(activeTab)}
        height="100%"
        readOnly={readOnly}
        onChange={onCodeChange ? onCodeChange(activeTab) : undefined}
        onSave={onCodeSave ? onCodeSave(activeTab) : undefined}
      />
    </div>
  );
}
