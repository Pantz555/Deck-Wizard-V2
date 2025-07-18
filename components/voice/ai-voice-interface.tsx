"use client";

import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Send,
  Folder as FolderIcon,
  FileText as FileIcon,
  FileJson,
  FileCode,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { MicrophoneButton } from "./microphone-button";
import { useAIWebsiteBuilder } from "@/hooks/use-ai-website-builder";
import { useVoiceRecognition } from "@/hooks/use-voice-recognition";
import { CodeViewer } from "@/components/CodeViewer";

// --- Enhanced File Tree Utilities ---
type FileNode = {
  name: string;
  type: "file" | "folder";
  content?: string;
  children?: FileNode[];
  path: string;
};

function buildFileTree(fileMap: { [filename: string]: string }): FileNode[] {
  const root: FileNode[] = [];

  // Sort files to ensure consistent ordering
  const sortedFiles = Object.entries(fileMap).sort(([a], [b]) =>
    a.localeCompare(b)
  );

  sortedFiles.forEach(([path, content]) => {
    const parts = path.split("/").filter(Boolean);
    let currentLevel = root;

    parts.forEach((part, idx) => {
      const isFile = idx === parts.length - 1;
      const currentPath = parts.slice(0, idx + 1).join("/");

      // Find existing node at current level
      let existingNode = currentLevel.find((node) => node.name === part);

      if (!existingNode) {
        // Create new node
        const newNode: FileNode = {
          name: part,
          type: isFile ? "file" : "folder",
          path: currentPath,
          ...(isFile ? { content } : { children: [] }),
        };

        currentLevel.push(newNode);
        existingNode = newNode;
      }

      // Move to next level if it's a folder
      if (!isFile && existingNode.children) {
        currentLevel = existingNode.children;
      }
    });
  });

  // Sort function: folders first, then files, both alphabetically
  const sortNodes = (nodes: FileNode[]): FileNode[] => {
    return nodes.sort((a, b) => {
      if (a.type !== b.type) {
        return a.type === "folder" ? -1 : 1;
      }
      return a.name.localeCompare(b.name);
    });
  };

  // Recursively sort all levels
  const sortRecursively = (nodes: FileNode[]): FileNode[] => {
    const sorted = sortNodes(nodes);
    return sorted.map((node) => {
      if (node.type === "folder" && node.children) {
        return {
          ...node,
          children: sortRecursively(node.children),
        };
      }
      return node;
    });
  };

  return sortRecursively(root);
}

function getFileIconComponent(filename: string) {
  const ext = filename.split(".").pop()?.toLowerCase();
  switch (ext) {
    case "js":
    case "jsx":
    case "ts":
    case "tsx":
      return <FileCode className="w-4 h-4 mr-1 text-[#7ee787]" />;
    case "json":
      return <FileJson className="w-4 h-4 mr-1 text-[#fbc02d]" />;
    case "css":
    case "html":
    case "md":
      return <FileIcon className="w-4 h-4 mr-1 text-[#90caf9]" />;
    default:
      return <FileIcon className="w-4 h-4 mr-1 text-[#c7c7c7]" />;
  }
}

function FileTree({
  nodes,
  onSelect,
  selectedPath,
  openFolders,
  setOpenFolders,
  depth = 0,
}: {
  nodes: FileNode[];
  onSelect: (path: string) => void;
  selectedPath: string | null;
  openFolders: { [key: string]: boolean };
  setOpenFolders: React.Dispatch<
    React.SetStateAction<{ [key: string]: boolean }>
  >;
  depth?: number;
}) {
  const handleToggle = (path: string) => {
    setOpenFolders((prev) => ({ ...prev, [path]: !prev[path] }));
  };

  return (
    <div className="select-none">
      {nodes.map((node) => {
        const isOpen = openFolders[node.path];

        if (node.type === "folder") {
          return (
            <div key={node.path}>
              <button
                onClick={() => handleToggle(node.path)}
                className="flex items-center gap-1 font-mono text-sm text-[#c7c7c7] hover:text-white hover:bg-[#2a2d2e] px-2 py-1 w-full text-left transition-colors duration-150"
                style={{ paddingLeft: `${depth * 16 + 8}px` }}
                tabIndex={0}
                aria-expanded={isOpen}
                aria-label={`Toggle folder ${node.name}`}
              >
                {isOpen ? (
                  <ChevronDown className="w-4 h-4 text-[#c7c7c7]" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-[#c7c7c7]" />
                )}
                <FolderIcon
                  className={`w-4 h-4 mr-1 ${
                    isOpen ? "text-[#dcb67a]" : "text-[#6a6a6a]"
                  }`}
                />
                <span className="truncate">{node.name}</span>
              </button>
              {isOpen && node.children && (
                <FileTree
                  nodes={node.children}
                  onSelect={onSelect}
                  selectedPath={selectedPath}
                  openFolders={openFolders}
                  setOpenFolders={setOpenFolders}
                  depth={depth + 1}
                />
              )}
            </div>
          );
        }

        // Only files are selectable
        return (
          <button
            key={node.path}
            onClick={() => onSelect(node.path)}
            className={`flex items-center gap-1 text-left w-full px-2 py-1 font-mono text-sm transition-colors duration-150 ${
              selectedPath === node.path
                ? "bg-[#37373d] text-[#ffffff] border-l-2 border-[#007acc]"
                : "hover:bg-[#2a2d2e] text-[#c7c7c7] hover:text-white"
            }`}
            style={{ paddingLeft: `${depth * 16 + 32}px` }}
            tabIndex={0}
            aria-current={selectedPath === node.path ? "page" : undefined}
            aria-label={`Open file ${node.name}`}
          >
            {getFileIconComponent(node.name)}
            <span className="truncate">{node.name}</span>
          </button>
        );
      })}
    </div>
  );
}

// --- Enhanced Explorer Panel ---
function ExplorerPanel({
  fileTree,
  onSelect,
  selectedPath,
  openFolders,
  setOpenFolders,
  sidebarWidth,
  onSidebarResize,
}: {
  fileTree: FileNode[];
  onSelect: (path: string) => void;
  selectedPath: string | null;
  openFolders: { [key: string]: boolean };
  setOpenFolders: React.Dispatch<
    React.SetStateAction<{ [key: string]: boolean }>
  >;
  sidebarWidth: number;
  onSidebarResize: (width: number) => void;
}) {
  // Drag to resize logic
  const sidebarRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    function onMouseMove(e: MouseEvent) {
      if (isDragging.current && sidebarRef.current) {
        const newWidth = Math.max(
          180,
          Math.min(
            500,
            e.clientX - sidebarRef.current.getBoundingClientRect().left
          )
        );
        onSidebarResize(newWidth);
      }
    }
    function onMouseUp() {
      isDragging.current = false;
      document.body.style.cursor = "";
    }
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };
  }, [onSidebarResize]);

  return (
    <div
      ref={sidebarRef}
      className="relative h-full bg-[#252526] border-r border-[#3e3e42] overflow-y-auto"
      style={{ width: sidebarWidth }}
    >
      <div className="p-3 border-b border-[#3e3e42]">
        <h3 className="text-[#c7c7c7] font-semibold text-sm uppercase tracking-wider">
          Explorer
        </h3>
      </div>
      <div className="p-2">
        <div className="mb-2">
          <div className="flex items-center gap-2 text-[#c7c7c7] font-mono text-sm px-2 py-1">
            <ChevronDown className="w-4 h-4" />
            <span>PROJECT</span>
          </div>
        </div>
        <FileTree
          nodes={fileTree}
          onSelect={onSelect}
          selectedPath={selectedPath}
          openFolders={openFolders}
          setOpenFolders={setOpenFolders}
        />
      </div>
      {/* Drag handle */}
      <div
        className="absolute top-0 right-0 w-2 h-full cursor-col-resize z-20"
        onMouseDown={() => {
          isDragging.current = true;
          document.body.style.cursor = "col-resize";
        }}
        style={{ userSelect: "none" }}
      />
    </div>
  );
}

// --- Enhanced Tab Bar ---
function TabBar({
  openTabs,
  activeTab,
  onTabSelect,
  onTabClose,
}: {
  openTabs: string[];
  activeTab: string | null;
  onTabSelect: (path: string) => void;
  onTabClose: (path: string) => void;
}) {
  const getFileName = (path: string) => path.split("/").pop() || path;

  return (
    <div className="flex bg-[#2d2d30] border-b border-[#3e3e42] overflow-x-auto">
      {openTabs.map((tab) => (
        <div
          key={tab}
          className={`flex items-center min-w-0 px-3 py-2 border-r border-[#3e3e42] cursor-pointer transition-colors duration-150 ${
            activeTab === tab
              ? "bg-[#1e1e1e] text-white border-t-2 border-t-[#007acc]"
              : "bg-[#2d2d30] text-[#c7c7c7] hover:bg-[#37373d]"
          }`}
          onClick={() => onTabSelect(tab)}
        >
          <span className="truncate text-sm font-mono max-w-[150px]">
            {getFileName(tab)}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onTabClose(tab);
            }}
            className="ml-2 hover:bg-[#464647] rounded p-1 transition-colors duration-150"
          >
            <span className="text-xs">×</span>
          </button>
        </div>
      ))}
    </div>
  );
}

// --- Main Component ---
export function AIVoiceInterface() {
  const [inputText, setInputText] = useState("");
  const [openTabs, setOpenTabs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const {
    sendMessage,
    isLoading,
    fileMap,
    selectedFile,
    setSelectedFile,
    messages,
  } = useAIWebsiteBuilder();
  const {
    isListening,
    transcript,
    startListening,
    stopListening,
    isSupported,
  } = useVoiceRecognition();
  const [openFolders, setOpenFolders] = useState<{ [key: string]: boolean }>(
    {}
  );
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [sidebarWidth, setSidebarWidth] = useState(320);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = Math.min(textarea.scrollHeight, 200) + "px";
    }
  }, [inputText, transcript, isListening]);

  // Auto-open root folders when files are first generated
  useEffect(() => {
    if (
      Object.keys(fileMap).length > 0 &&
      Object.keys(openFolders).length === 0
    ) {
      const initialOpenFolders: { [key: string]: boolean } = {};
      Object.keys(fileMap).forEach((path) => {
        const parts = path.split("/");
        if (parts.length > 1) {
          // Open first level folders
          initialOpenFolders[parts[0]] = true;
        }
      });
      setOpenFolders(initialOpenFolders);
    }
  }, [fileMap, openFolders]);

  const handleSendMessage = async () => {
    if ((isListening ? transcript : inputText).trim()) {
      await sendMessage(isListening ? transcript : inputText);
      setInputText("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening();
      if (transcript) {
        setInputText(transcript);
      }
    } else {
      startListening();
    }
  };

  const handleFileSelect = (path: string) => {
    setSelectedFile(path);
    setActiveTab(path);

    // Add to open tabs if not already there
    if (!openTabs.includes(path)) {
      setOpenTabs((prev) => [...prev, path]);
    }
  };

  const handleTabClose = (path: string) => {
    setOpenTabs((prev) => prev.filter((tab) => tab !== path));

    // If closing the active tab, switch to another tab or null
    if (activeTab === path) {
      const remainingTabs = openTabs.filter((tab) => tab !== path);
      const newActiveTab =
        remainingTabs.length > 0
          ? remainingTabs[remainingTabs.length - 1]
          : null;
      setActiveTab(newActiveTab);
      setSelectedFile(newActiveTab);
    }
  };

  const handleTabSelect = (path: string) => {
    setActiveTab(path);
    setSelectedFile(path);
  };

  // Build file tree
  const fileTree = buildFileTree(fileMap);
  const hasCode = Object.keys(fileMap).length > 0;

  // VS Code-like interface after code is generated
  if (hasCode) {
    return (
      <div className="flex w-full max-w-7xl mx-auto mt-8 h-[700px] bg-[#1e1e1e] rounded-lg shadow-xl overflow-hidden border border-[#3e3e42]">
        <ExplorerPanel
          fileTree={fileTree}
          onSelect={handleFileSelect}
          selectedPath={selectedFile}
          openFolders={openFolders}
          setOpenFolders={setOpenFolders}
          sidebarWidth={sidebarWidth}
          onSidebarResize={setSidebarWidth}
        />
        <div className="flex-1 h-full flex flex-col">
          <TabBar
            openTabs={openTabs}
            activeTab={activeTab}
            onTabSelect={handleTabSelect}
            onTabClose={handleTabClose}
          />
          <div className="flex-1 overflow-hidden">
            {activeTab && fileMap[activeTab] ? (
              <CodeViewer
                code={fileMap[activeTab]}
                language={
                  activeTab.endsWith(".js") || activeTab.endsWith(".jsx")
                    ? "javascript"
                    : activeTab.endsWith(".ts") || activeTab.endsWith(".tsx")
                    ? "typescript"
                    : activeTab.endsWith(".json")
                    ? "json"
                    : activeTab.endsWith(".css")
                    ? "css"
                    : activeTab.endsWith(".html")
                    ? "html"
                    : activeTab.endsWith(".md")
                    ? "markdown"
                    : "plaintext"
                }
                height="100%"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-[#c7c7c7] bg-[#1e1e1e]">
                <div className="text-center">
                  <FileIcon className="w-12 h-12 mx-auto mb-4 text-[#6a6a6a]" />
                  <p className="text-lg font-mono">
                    Select a file to view its contents
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Initial input interface
  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center"
      style={{ minHeight: "60vh" }}
    >
      <div className="w-full max-w-3xl mx-auto flex flex-col items-center animate-fade-in">
        <h1 className="text-5xl font-bold text-gray-900 mb-4 text-center font-display tracking-tight">
          Build something with Spark
        </h1>
        <p className="text-lg text-gray-500 mb-12 text-center max-w-2xl">
          Describe your website and features, and I'll generate the code for
          you!
        </p>
        <div className="w-full flex items-center justify-center">
          <div
            className="relative w-full bg-white border border-gray-200 shadow-md rounded-2xl px-6 py-4 gap-2 items-center"
            style={{ minHeight: "120px", height: "120px" }}
          >
            <Textarea
              ref={textareaRef}
              value={isListening ? transcript : inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={
                isListening
                  ? "Listening..."
                  : "Describe your website or paste requirements..."
              }
              className="absolute inset-0 w-full h-full min-h-[120px] max-h-[200px] text-base bg-transparent border-none focus:ring-0 focus:outline-none font-sans resize-none pr-32 py-4 pl-4 z-0"
              disabled={isLoading || isListening}
              style={{ resize: "none", boxShadow: "none" }}
            />
            <div className="absolute right-6 bottom-4 flex flex-row gap-2 z-10">
              {isSupported && (
                <button
                  onClick={handleVoiceToggle}
                  className={`flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 border border-gray-300 ${
                    isListening ? "ring-2 ring-purple-500" : ""
                  }`}
                  style={{ width: 44, height: 44 }}
                >
                  <MicrophoneButton
                    isListening={isListening}
                    onToggle={handleVoiceToggle}
                  />
                </button>
              )}
              <Button
                onClick={handleSendMessage}
                disabled={isLoading || (!inputText.trim() && !transcript)}
                size="lg"
                className="flex items-center justify-center h-[44px] w-[44px] rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow font-bold p-0"
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
        {isListening && (
          <div className="mt-3 text-base text-purple-600 flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            Listening... Click the mic again to stop
          </div>
        )}
      </div>
    </div>
  );
}
