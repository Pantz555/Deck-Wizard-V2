import React from "react";
import { FileText as FileIcon, FileCode } from "lucide-react";
import { CodeViewer } from "@/components/CodeViewer";

interface CodePreviewAreaProps {
  hasCode: boolean;
  activeTab: string | null;
  fileMap: { [filename: string]: string };
}

export function CodePreviewArea({
  hasCode,
  activeTab,
  fileMap,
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
      <div className="flex items-center justify-center h-full bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center p-12">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center shadow-lg">
            <FileCode className="w-12 h-12 text-purple-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Code Preview
          </h3>
          <p className="text-gray-600 max-w-md mx-auto text-lg">
            Your generated code will appear here. Start by describing your
            website in the chat.
          </p>
          <div className="mt-8 flex justify-center">
            <div className="bg-white rounded-lg px-6 py-3 shadow-md border border-slate-200">
              <span className="text-sm text-gray-500">
                💡 Tip: Be specific about your requirements
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (
    !activeTab ||
    !Object.prototype.hasOwnProperty.call(safeFileMap, activeTab)
  ) {
    return (
      <div className="flex items-center justify-center h-full bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center p-8">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center shadow-lg">
            <FileIcon className="w-10 h-10 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">
            Select a file to view
          </h3>
          <p className="text-gray-600 max-w-sm mx-auto">
            Choose a file from the explorer to see its contents in the editor.
          </p>
        </div>
      </div>
    );
  }

  let codeToShow = safeFileMap[activeTab];
  if (!codeToShow) {
    // Try to find a key that ends with the activeTab (for example, just the filename)
    const foundKey = Object.keys(safeFileMap).find(
      (key) => key === activeTab || key.endsWith("/" + activeTab)
    );
    if (foundKey) codeToShow = safeFileMap[foundKey];
  }

  console.log("activeTab:", activeTab);
  console.log("fileMap keys:", Object.keys(safeFileMap));

  return (
    <CodeViewer
      code={codeToShow}
      language={getLanguage(activeTab)}
      height="100%"
    />
  );
}
