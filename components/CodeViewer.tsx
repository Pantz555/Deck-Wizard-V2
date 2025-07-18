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
        borderRadius: 0,
        overflow: "hidden",
      }}
      className="bg-white"
    >
      <MonacoEditor
        height="100%"
        defaultLanguage={language}
        value={code}
        theme="vs"
        options={{
          readOnly: true,
          fontSize: 14,
          lineHeight: 22,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          wordWrap: "on",
          smoothScrolling: true,
          padding: { top: 16, bottom: 16 },
          lineNumbers: "on",
          renderLineHighlight: "line",
          selectionHighlight: false,
          occurrencesHighlight: "off",
          renderWhitespace: "none",
          fontFamily:
            "'JetBrains Mono', 'Fira Code', 'Cascadia Code', 'SF Mono', Consolas, 'Liberation Mono', Menlo, monospace",
          fontLigatures: true,
          cursorBlinking: "smooth",
          cursorSmoothCaretAnimation: "on",
        }}
      />
    </div>
  );
}
