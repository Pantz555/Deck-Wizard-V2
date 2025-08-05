// components/PreviewFrame.tsx
import React, { useRef, useEffect, useState, useCallback } from "react";
import { RefreshCw, ExternalLink, AlertCircle } from "lucide-react";

interface PreviewFrameProps {
  fileMap: { [filename: string]: string };
  className?: string;
}

export function PreviewFrame({ fileMap, className = "" }: PreviewFrameProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const processCodeForBrowser = (code: string, fileName: string) => {
    let processedCode = code;

    // Store the original code for analysis
    const hasReactImport = /import\s+.*React.*from\s+['"`]react['"`]/.test(
      code
    );
    const hasReactDomImport =
      /import\s+.*ReactDOM.*from\s+['"`]react-dom['"`]/.test(code);
    const hasDefaultExport = /export\s+default\s+/.test(code);
    const hasNamedExports = /export\s+\{[^}]*\}/.test(code);

    // Transform imports - preserve React and ReactDOM references
    processedCode = processedCode
      // Replace React imports
      .replace(
        /import\s+React\s*,?\s*\{([^}]*)\}\s+from\s+['"`]react['"`];?\s*/g,
        "const { $1 } = React;"
      )
      .replace(
        /import\s+React\s+from\s+['"`]react['"`];?\s*/g,
        "// React is available globally"
      )
      .replace(
        /import\s+\{([^}]*)\}\s+from\s+['"`]react['"`];?\s*/g,
        "const { $1 } = React;"
      )

      // Replace ReactDOM imports
      .replace(
        /import\s+ReactDOM\s+from\s+['"`]react-dom(\/client)?['"`];?\s*/g,
        "const ReactDOM = window.ReactDOM;"
      )
      .replace(
        /import\s+\{([^}]*)\}\s+from\s+['"`]react-dom(\/client)?['"`];?\s*/g,
        "const { $1 } = window.ReactDOM;"
      )

      // Remove other imports (replace with empty objects or known globals)
      .replace(/import\s+.*?\s+from\s+['"`][^'"`]*['"`];?\s*/g, "")

      // Handle exports
      .replace(/export\s+default\s+function\s+(\w+)/g, "function $1")
      .replace(/export\s+default\s+/g, "window.__defaultExport = ")
      .replace(/export\s+function\s+(\w+)/g, "window.$1 = function $1")
      .replace(/export\s+const\s+(\w+)/g, "window.$1 = const $1; window.$1")
      .replace(/export\s+\{([^}]*)\}\s*;?\s*/g, (match, exports) => {
        const exportList = exports.split(",").map((e) => e.trim());
        return exportList.map((exp) => `window.${exp} = ${exp};`).join("\n");
      })

      // Replace module.exports
      .replace(/module\.exports\s*=\s*/g, "window.__moduleExports = ")

      // Replace require() calls with stubs
      .replace(/require\(['"`]react['"`]\)/g, "React")
      .replace(/require\(['"`]react-dom['"`]\)/g, "ReactDOM")
      .replace(/require\(['"`][^'"`]*['"`]\)/g, "{}");

    // If this appears to be a React component file, add rendering logic
    if (
      fileName?.includes("App.") ||
      fileName?.includes("app.") ||
      (hasDefaultExport &&
        (code?.includes("return (") ||
          code?.includes("return<") ||
          code?.includes("jsx") ||
          code?.includes("JSX")))
    ) {
      processedCode += `

// Auto-render if this looks like a main component
if (typeof window.__defaultExport === 'function' || typeof window.__defaultExport === 'object') {
  const root = document.getElementById('root');
  if (root && window.ReactDOM) {
    try {
      const Component = window.__defaultExport;
      if (window.ReactDOM.createRoot) {
        const rootInstance = window.ReactDOM.createRoot(root);
        rootInstance.render(React.createElement(Component));
      } else {
        window.ReactDOM.render(React.createElement(Component), root);
      }
    } catch (e) {
      console.error('Render error:', e);
      root.innerHTML = '<div class="error">Render Error: ' + e.message + '</div>';
    }
  }
}`;
    }

    return processedCode;
  };

  const generateHTML = useCallback((files: { [filename: string]: string }) => {
    // Find the main HTML file
    const htmlFile =
      files["index.html"] ||
      files["public/index.html"] ||
      Object.keys(files).find((f) => f.endsWith(".html"));

    if (!htmlFile) {
      // Generate a default HTML structure if no HTML file exists
      const jsFiles = Object.keys(files).filter(
        (f) => f.endsWith(".js") || f.endsWith(".jsx")
      );
      const cssFiles = Object.keys(files).filter((f) => f.endsWith(".css"));

      let htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Preview</title>
    <script>
      // Polyfills for common Node.js globals
      window.global = window;
      window.process = { env: { NODE_ENV: 'development' } };
      window.Buffer = window.Buffer || {};
      window.module = { exports: {} };
      window.exports = window.module.exports;
      window.__moduleExports = {};
      window.__defaultExport = null;
      
      // Error handling
      window.addEventListener('error', function(e) {
        console.error('Preview Error:', e.error);
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error';
        errorDiv.textContent = 'Error: ' + e.message;
        document.body.appendChild(errorDiv);
      });
      
      // Handle unhandled promise rejections
      window.addEventListener('unhandledrejection', function(e) {
        console.error('Promise rejection:', e.reason);
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error';
        errorDiv.textContent = 'Promise Error: ' + e.reason;
        document.body.appendChild(errorDiv);
      });
    </script>
    <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <script>
      // Make ReactDOM available globally
      window.ReactDOM = ReactDOM;
    </script>
    <style>
      body { margin: 0; padding: 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
      .error { 
        color: #dc3545; 
        background: #f8d7da; 
        padding: 15px; 
        border-radius: 8px; 
        margin: 10px 0;
        border: 1px solid #f5c6cb;
      }
      #root {
        min-height: 200px;
      }
    </style>`;

      // Add CSS files
      cssFiles.forEach((cssFile) => {
        htmlContent += `\n    <style>\n${files[cssFile]}\n    </style>`;
      });

      htmlContent += `\n</head>\n<body>\n    <div id="root"></div>\n`;

      // Sort JS files - put main files (App, index) last
      const sortedJsFiles = jsFiles.sort((a, b) => {
        const aIsMain =
          a.toLowerCase()?.includes("app") ||
          a.toLowerCase()?.includes("index");
        const bIsMain =
          b.toLowerCase()?.includes("app") ||
          b.toLowerCase()?.includes("index");
        if (aIsMain && !bIsMain) return 1;
        if (!aIsMain && bIsMain) return -1;
        return 0;
      });

      // Add JS files
      sortedJsFiles.forEach((jsFile) => {
        const code = processCodeForBrowser(files[jsFile], jsFile);
        if (jsFile.endsWith(".jsx") || jsFile.endsWith(".tsx")) {
          htmlContent += `\n    <script type="text/babel" data-type="module">\n${code}\n    </script>`;
        } else {
          htmlContent += `\n    <script>\n      try {\n${code}\n      } catch(e) { 
        console.error('Script error in ${jsFile}:', e); 
        document.body.innerHTML += '<div class=\"error\">Error in ${jsFile}: ' + e.message + '</div>';
      }\n    </script>`;
        }
      });

      // Add fallback rendering if no component was auto-rendered
      htmlContent += `
    <script>
      // Fallback rendering - try to render something if root is empty
      setTimeout(() => {
        const root = document.getElementById('root');
        if (root && (!root.innerHTML || root.innerHTML.trim() === '')) {
          if (window.__defaultExport) {
            try {
              if (window.ReactDOM.createRoot) {
                const rootInstance = window.ReactDOM.createRoot(root);
                rootInstance.render(React.createElement(window.__defaultExport));
              } else {
                window.ReactDOM.render(React.createElement(window.__defaultExport), root);
              }
            } catch (e) {
              root.innerHTML = '<div class="error">Component Render Error: ' + e.message + '</div>';
            }
          } else {
            // Show available components for debugging
            const availableComponents = Object.keys(window).filter(key => 
              typeof window[key] === 'function' && 
              key[0] === key[0].toUpperCase() &&
              key !== 'React' && 
              key !== 'ReactDOM'
            );
            
            if (availableComponents.length > 0) {
              root.innerHTML = '<div style="padding: 20px;"><h3>Available Components:</h3><ul>' + 
                availableComponents.map(comp => '<li>' + comp + '</li>').join('') + 
                '</ul><p>Try adding: <code>ReactDOM.render(React.createElement(' + availableComponents[0] + '), document.getElementById("root"));</code></p></div>';
            } else {
              root.innerHTML = '<div style="padding: 20px; text-align: center; color: #666;"><h3>Preview Ready</h3><p>No React components detected. Add some JSX code to see the preview.</p></div>';
            }
          }
        }
      }, 100);
    </script>`;

      htmlContent += `\n</body>\n</html>`;
      return htmlContent;
    }

    // If HTML file exists, process it
    let htmlContent = files[htmlFile];

    // Inject other files into the HTML
    const jsFiles = Object.keys(files).filter(
      (f) => (f.endsWith(".js") || f.endsWith(".jsx")) && f !== htmlFile
    );
    const cssFiles = Object.keys(files).filter((f) => f.endsWith(".css"));

    // Add polyfills and error handling to existing HTML
    const polyfillScript = `
    <script>
      // Polyfills for common Node.js globals
      window.global = window;
      window.process = { env: { NODE_ENV: 'development' } };
      window.Buffer = window.Buffer || {};
      window.module = { exports: {} };
      window.exports = window.module.exports;
      window.__moduleExports = {};
      
      // Error handling
      window.addEventListener('error', function(e) {
        console.error('Preview Error:', e.error);
        document.body.innerHTML += '<div class="error">Error: ' + e.message + '</div>';
      });
    </script>`;

    // Add CSS files to head
    if (cssFiles.length > 0) {
      const cssIncludes = cssFiles
        .map((cssFile) => `<style>\n${files[cssFile]}\n</style>`)
        .join("\n");

      if (htmlContent?.includes("</head>")) {
        htmlContent = htmlContent.replace("</head>", `${cssIncludes}\n</head>`);
      } else {
        htmlContent = `<style>\n${cssFiles
          .map((f) => files[f])
          .join("\n")}\n</style>\n${htmlContent}`;
      }
    }

    // Add polyfill script to head
    if (htmlContent?.includes("<head>")) {
      htmlContent = htmlContent.replace("<head>", `<head>\n${polyfillScript}`);
    } else {
      htmlContent = polyfillScript + htmlContent;
    }

    // Add JS files before closing body tag
    if (jsFiles.length > 0) {
      const jsIncludes = jsFiles
        .map((jsFile) => {
          const code = processCodeForBrowser(files[jsFile], jsFile);
          if (jsFile.endsWith(".jsx") || jsFile.endsWith(".tsx")) {
            return `<script type="text/babel" data-type="module">\n${code}\n</script>`;
          }
          return `<script>\n      try {\n${code}\n      } catch(e) { console.error('Script error in ${jsFile}:', e); }\n    </script>`;
        })
        .join("\n");

      if (htmlContent?.includes("</body>")) {
        htmlContent = htmlContent.replace("</body>", `${jsIncludes}\n</body>`);
      } else {
        htmlContent += `\n${jsIncludes}`;
      }
    }

    // Ensure React and Babel are available if JSX is present
    const hasJSX = Object.keys(files).some(
      (f) => f.endsWith(".jsx") || f.endsWith(".tsx")
    );
    if (hasJSX && !htmlContent?.includes("unpkg.com/react")) {
      const reactScripts = `
    <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>`;

      if (htmlContent?.includes("</head>")) {
        htmlContent = htmlContent.replace(
          "</head>",
          `${reactScripts}\n</head>`
        );
      } else {
        htmlContent = reactScripts + htmlContent;
      }
    }

    return htmlContent;
  }, []);

  const updatePreview = useCallback(() => {
    if (!iframeRef.current || !fileMap || Object.keys(fileMap).length === 0) {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const htmlContent = generateHTML(fileMap);
      const iframe = iframeRef.current;
      const doc = iframe.contentDocument || iframe.contentWindow?.document;

      if (doc) {
        doc.open();
        doc.write(htmlContent);
        doc.close();

        // Handle iframe load event
        const handleLoad = () => {
          setIsLoading(false);

          // Capture console errors from iframe
          try {
            const iframeWindow = iframe.contentWindow;
            if (iframeWindow) {
              iframeWindow.addEventListener("error", (e) => {
                setError(`Runtime Error: ${e.message}`);
              });

              iframeWindow.addEventListener("unhandledrejection", (e) => {
                setError(`Promise Rejection: ${e.reason}`);
              });
            }
          } catch (e) {
            // Cross-origin restrictions might prevent this
          }
        };

        iframe.onload = handleLoad;
      }
    } catch (err) {
      setError(
        `Preview Error: ${err instanceof Error ? err.message : "Unknown error"}`
      );
      setIsLoading(false);
    }
  }, [fileMap, generateHTML]);

  useEffect(() => {
    const timer = setTimeout(updatePreview, 300); // Debounce updates
    return () => clearTimeout(timer);
  }, [updatePreview, refreshKey]);

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const handleOpenInNewTab = () => {
    const htmlContent = generateHTML(fileMap);
    const newWindow = window.open();
    if (newWindow) {
      newWindow.document.write(htmlContent);
      newWindow.document.close();
    }
  };

  return (
    <div className={`flex flex-col h-full bg-white ${className}`}>
      {/* Toolbar */}
      <div className="flex items-center justify-between p-3 border-b bg-gray-50">
        <div className="flex items-center gap-2">
          <h3 className="font-medium text-gray-700">Live Preview</h3>
          {isLoading && (
            <RefreshCw className="h-4 w-4 text-blue-500 animate-spin" />
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleRefresh}
            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            disabled={isLoading}
          >
            <RefreshCw className="h-3 w-3" />
            Refresh
          </button>
          <button
            onClick={handleOpenInNewTab}
            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
          >
            <ExternalLink className="h-3 w-3" />
            Open in New Tab
          </button>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-50 border-b border-red-200 text-red-700">
          <AlertCircle className="h-4 w-4" />
          <span className="text-sm">{error}</span>
        </div>
      )}

      {/* Preview Frame */}
      <div className="flex-1 relative">
        {Object.keys(fileMap).length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <div className="text-4xl mb-2">🌐</div>
              <p>No code to preview</p>
              <p className="text-sm text-gray-400">
                Generate some code to see the live preview
              </p>
            </div>
          </div>
        ) : (
          <iframe
            ref={iframeRef}
            className="w-full h-full border-0"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
            title="Code Preview"
          />
        )}

        {/* Loading Overlay */}
        {isLoading && Object.keys(fileMap).length > 0 && (
          <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center">
            <div className="flex items-center gap-2 text-gray-600">
              <RefreshCw className="h-5 w-5 animate-spin" />
              <span>Loading preview...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
