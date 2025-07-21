import dynamic from "next/dynamic";
import React from "react";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
});

interface CodeViewerProps {
  code: string;
  language?: string;
  height?: string;
  readOnly?: boolean;
  onChange?: (value: string | undefined) => void;
  onSave?: (value: string) => void;
}

export function CodeViewer({
  code,
  language = "typescript",
  height = "500px",
  readOnly = false,
  onChange,
  onSave,
}: CodeViewerProps) {
  const handleEditorChange = (value: string | undefined) => {
    if (onChange) {
      onChange(value);
    }
  };

  const handleKeyDown = (event: any) => {
    // Save on Ctrl+S (Cmd+S on Mac)
    if ((event.ctrlKey || event.metaKey) && event.key === "s") {
      event.preventDefault();
      if (onSave && code) {
        onSave(code);
      }
    }
  };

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
        onChange={handleEditorChange}
        onMount={(editor) => {
          // Add keyboard shortcuts
          editor.onKeyDown(handleKeyDown);
        }}
        options={{
          readOnly,
          fontSize: 14,
          lineHeight: 22,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          wordWrap: "on",
          smoothScrolling: true,
          padding: { top: 16, bottom: 16 },
          lineNumbers: "on",
          renderLineHighlight: "line",
          selectionHighlight: !readOnly,
          occurrencesHighlight: readOnly ? "off" : "singleFile",
          renderWhitespace: "none",
          fontFamily:
            "'JetBrains Mono', 'Fira Code', 'Cascadia Code', 'SF Mono', Consolas, 'Liberation Mono', Menlo, monospace",
          fontLigatures: true,
          cursorBlinking: "smooth",
          cursorSmoothCaretAnimation: "on",
          // Simplified and commonly supported options
          autoIndent: "full",
          automaticLayout: true,
          contextmenu: true,
          dragAndDrop: true,
          folding: true,
          formatOnPaste: true,
          formatOnType: true,
          links: true,
          mouseWheelZoom: true,
          multiCursorModifier: "alt",
          quickSuggestions: true,
          roundedSelection: true,
          scrollbar: {
            vertical: "auto",
            horizontal: "auto",
            useShadows: true,
            verticalHasArrows: false,
            horizontalHasArrows: false,
            verticalScrollbarSize: 14,
            horizontalScrollbarSize: 10,
          },
          selectOnLineNumbers: true,
          showFoldingControls: "mouseover",
          suggestOnTriggerCharacters: true,
          tabCompletion: "on",
          useTabStops: true,
          wordBasedSuggestions: "off", // Changed to "off" instead of true/false
        }}
      />
    </div>
  );
}
