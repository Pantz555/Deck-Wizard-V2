"use client";

import { useState, useEffect, useRef } from "react";
import { Eye, Code2, ExternalLink, RefreshCw } from "lucide-react";

interface CodePreviewProps {
  fileMap: { [filename: string]: string };
  className?: string;
}

export function CodePreview({ fileMap, className = "" }: CodePreviewProps) {
  const [viewMode, setViewMode] = useState<"code" | "preview">("preview");
  const [isLoading, setIsLoading] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Generate the complete HTML for the iframe
  const generatePreviewHTML = () => {
    const files = fileMap || {};

    // Get the main HTML file or create a default one
    const indexHtml =
      files["public/index.html"] ||
      files["index.html"] ||
      `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Preview</title>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/react-router-dom@6/dist/umd/react-router-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
    .container { max-width: 1200px; margin: 0 auto; padding: 1rem; }
  </style>
</head>
<body>
  <div id="root"></div>
  <script type="text/babel">
    ${generateReactCode(files)}
  </script>
</body>
</html>`;

    return indexHtml;
  };

  // Convert React/TypeScript files to browser-compatible code
  const generateReactCode = (files: { [filename: string]: string }) => {
    let code = "";

    // Create module system
    code += `
const modules = {};
const require = (path) => {
  if (path.startsWith('./')) {
    path = path.slice(2);
  }
  if (path.startsWith('../')) {
    // Handle relative imports
    path = path.replace(/\.\.\//g, '');
  }
  return modules[path] || {};
};

// React Router components
const { BrowserRouter: Router, Routes, Route, Link, useNavigate } = ReactRouterDOM;
const { useState, useEffect, useRef } = React;

`;

    // Process each file
    Object.entries(files).forEach(([filePath, content]) => {
      if (filePath.endsWith(".tsx") || filePath.endsWith(".ts")) {
        const moduleName = filePath
          .replace(/^src\//, "")
          .replace(/\.tsx?$/, "");

        // Convert TypeScript/React to browser-compatible JavaScript
        let processedContent = content
          // Remove import statements and convert to variable assignments
          .replace(/import\s+.*?from\s+['"].*?['"];?\s*/g, "")
          // Remove export default and export statements
          .replace(/export\s+default\s+/g, "")
          .replace(/export\s+/g, "")
          // Convert React.FC type annotations
          .replace(/:\s*React\.FC.*?=/g, " =")
          // Remove TypeScript interfaces and types
          .replace(/interface\s+\w+\s*{[^}]*}/g, "")
          .replace(/type\s+\w+\s*=.*?;/g, "")
          // Remove TypeScript type annotations
          .replace(/:\s*\w+(\[\])?(\s*\|.*?)?/g, "")
          // Convert function component syntax
          .replace(/const\s+(\w+):\s*React\.FC.*?=/, "const $1 =")
          // Handle children prop
          .replace(/\{\s*children\s*\}/g, "{ children }")
          // Convert Router component names if needed
          .replace(/from\s+['"]react-router-dom['"]/, "");

        code += `
// Module: ${moduleName}
${processedContent}
modules['${moduleName}'] = ${getComponentName(content)};
modules['${filePath}'] = ${getComponentName(content)};
`;
      }
    });

    // Add the main App rendering
    code += `
// Render the app
try {
  const App = modules['App'] || modules['src/App'] || (() => React.createElement('div', null, 'No App component found'));
  ReactDOM.render(React.createElement(App), document.getElementById('root'));
} catch (error) {
  console.error('Error rendering app:', error);
  document.getElementById('root').innerHTML = '<div style="padding: 20px; color: red;">Error: ' + error.message + '</div>';
}
`;

    return code;
  };

  // Extract component name from file content
  const getComponentName = (content: string) => {
    const match = content.match(/(?:const|function)\s+(\w+)/);
    return match ? match[1] : "Component";
  };

  // Refresh the preview
  const refreshPreview = () => {
    setIsLoading(true);
    if (iframeRef.current) {
      const htmlContent = generatePreviewHTML();
      const blob = new Blob([htmlContent], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      iframeRef.current.src = url;

      // Clean up the blob URL after loading
      iframeRef.current.onload = () => {
        URL.revokeObjectURL(url);
        setIsLoading(false);
      };
    }
  };

  // Auto-refresh when fileMap changes
  useEffect(() => {
    if (viewMode === "preview" && Object.keys(fileMap).length > 0) {
      refreshPreview();
    }
  }, [fileMap, viewMode]);

  // Open in new tab
  const openInNewTab = () => {
    const htmlContent = generatePreviewHTML();
    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
    // Clean up after a delay
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className={`flex flex-col h-full ${className}`}>
      {/* Header with toggle buttons */}
      <div className="flex items-center justify-between p-4 border-b bg-gray-50">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode("code")}
            className={`flex items-center px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              viewMode === "code"
                ? "bg-blue-100 text-blue-700 border border-blue-200"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            }`}
          >
            <Code2 className="w-4 h-4 mr-1" />
            Code
          </button>
          <button
            onClick={() => setViewMode("preview")}
            className={`flex items-center px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              viewMode === "preview"
                ? "bg-blue-100 text-blue-700 border border-blue-200"
                : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            }`}
          >
            <Eye className="w-4 h-4 mr-1" />
            Preview
          </button>
        </div>

        {viewMode === "preview" && (
          <div className="flex items-center space-x-2">
            <button
              onClick={refreshPreview}
              disabled={isLoading}
              className="flex items-center px-2 py-1 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
              title="Refresh Preview"
            >
              <RefreshCw
                className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`}
              />
            </button>
            <button
              onClick={openInNewTab}
              className="flex items-center px-2 py-1 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
              title="Open in New Tab"
            >
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Content area */}
      <div className="flex-1 overflow-hidden">
        {viewMode === "code" ? (
          <div className="h-full overflow-auto bg-gray-900 text-gray-100 p-4">
            <pre className="text-sm">
              <code>{JSON.stringify(fileMap, null, 2)}</code>
            </pre>
          </div>
        ) : (
          <div className="relative h-full">
            {isLoading && (
              <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10">
                <div className="flex items-center space-x-2 text-gray-600">
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>Loading preview...</span>
                </div>
              </div>
            )}
            <iframe
              ref={iframeRef}
              className="w-full h-full border-0"
              sandbox="allow-scripts allow-same-origin"
              title="Code Preview"
            />
          </div>
        )}
      </div>
    </div>
  );
}
