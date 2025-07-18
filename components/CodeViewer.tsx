import dynamic from "next/dynamic";
import React from "react";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
});

interface CodeViewerProps {
  code: string;
  language?: string;
  height?: string;
}

export function CodeViewer({
  code,
  language = "typescript",
  height = "500px",
}: CodeViewerProps) {
  return (
    <div
      style={{
        height,
        borderRadius: 12,
        overflow: "hidden",
        boxShadow: "0 2px 16px #0001",
      }}
    >
      <MonacoEditor
        height="100%"
        defaultLanguage={language}
        value={code}
        theme="vs-dark"
        options={{
          readOnly: true,
          fontSize: 16,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          wordWrap: "on",
          smoothScrolling: true,
        }}
      />
    </div>
  );
}
