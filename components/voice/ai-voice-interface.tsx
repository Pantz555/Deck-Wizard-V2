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

// --- Chat Interface Component ---
function ChatInterface({
  messages,
  inputText,
  setInputText,
  isListening,
  transcript,
  isLoading,
  onSendMessage,
  onKeyPress,
  onVoiceToggle,
  isSupported,
  textareaRef,
}: {
  messages: any[];
  inputText: string;
  setInputText: (text: string) => void;
  isListening: boolean;
  transcript: string;
  isLoading: boolean;
  onSendMessage: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
  onVoiceToggle: () => void;
  isSupported: boolean;
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
}) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 to-blue-50 border-r border-slate-200 shadow-lg">
      {/* Chat Header */}
      <div className="p-2 border-b border-slate-200 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <span className="text-lg font-bold">✨</span>
          </div>
          <div>
            <h2 className="text-xl font-bold">Spark AI</h2>
            <p className="text-sm text-purple-100">Your AI Website Builder</p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
        {messages.length === 0 && (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">🚀</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Ready to build!
            </h3>
            <p className="text-gray-600 max-w-sm mx-auto">
              Tell me what kind of website you'd like to create and I'll
              generate the code for you.
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${
              message.role === "user" ? "justify-end" : "justify-start"
            } animate-fade-in`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-5 py-3 shadow-md ${
                message.role === "user"
                  ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white"
                  : "bg-white text-gray-900 border border-slate-200"
              }`}
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {message.content}
              </p>
              <div
                className={`text-xs mt-2 ${
                  message.role === "user" ? "text-purple-100" : "text-gray-500"
                }`}
              >
                {new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-white rounded-2xl px-5 py-3 shadow-md border border-slate-200">
              <div className="flex items-center space-x-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600 font-medium">
                  Crafting your website...
                </span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-6 border-t border-slate-200 bg-white">
        <div className="relative">
          <Textarea
            ref={textareaRef}
            value={isListening ? transcript : inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={onKeyPress}
            placeholder={
              isListening
                ? "🎤 Listening..."
                : "Ask for changes or describe new features..."
            }
            className="w-full min-h-[80px] max-h-[160px] text-sm border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none pr-24 py-4 pl-4 bg-slate-50 placeholder-gray-500 transition-all duration-200"
            disabled={isLoading || isListening}
          />
          <div className="absolute right-3 bottom-3 flex items-center gap-2">
            {isSupported && (
              <button
                onClick={onVoiceToggle}
                className={`p-1 rounded-full transition-all duration-200 ${
                  isListening
                    ? "bg-red-100 ring-2 ring-red-500 hover:bg-red-200"
                    : "bg-slate-100 hover:bg-slate-200 border border-slate-300"
                }`}
              >
                <MicrophoneButton
                  isListening={isListening}
                  onToggle={onVoiceToggle}
                />
              </button>
            )}
            <Button
              onClick={onSendMessage}
              disabled={isLoading || (!inputText.trim() && !transcript)}
              size="sm"
              className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed p-0"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
        {isListening && (
          <div className="mt-3 text-sm text-red-600 flex items-center gap-2 animate-pulse">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="font-medium">
              Recording... Click the mic to stop
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

// --- Main Component ---
export function AIVoiceInterface() {
  const [inputText, setInputText] = useState("");
  const [openTabs, setOpenTabs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [showChatInterface, setShowChatInterface] = useState(false);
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
  const [chatWidth, setChatWidth] = useState(450);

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
      // Show chat interface after first message
      if (!showChatInterface) {
        setShowChatInterface(true);
      }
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

  // Show chat + code interface after first message or when code exists
  if (showChatInterface || hasCode) {
    return (
      <div className="flex w-full h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {/* Chat Interface - Left Side */}
        <div style={{ width: chatWidth }} className="flex-shrink-0 shadow-xl">
          <ChatInterface
            messages={messages}
            inputText={inputText}
            setInputText={setInputText}
            isListening={isListening}
            transcript={transcript}
            isLoading={isLoading}
            onSendMessage={handleSendMessage}
            onKeyPress={handleKeyPress}
            onVoiceToggle={handleVoiceToggle}
            isSupported={isSupported}
            textareaRef={textareaRef}
          />
        </div>

        {/* Resizer for chat width */}
        <div
          className="w-2 bg-gradient-to-b from-purple-200 to-blue-200 hover:from-purple-300 hover:to-blue-300 cursor-col-resize flex-shrink-0 transition-colors duration-200"
          onMouseDown={(e) => {
            const startX = e.clientX;
            const startWidth = chatWidth;

            const handleMouseMove = (e: MouseEvent) => {
              const deltaX = e.clientX - startX;
              const newWidth = Math.max(
                350,
                Math.min(700, startWidth + deltaX)
              );
              setChatWidth(newWidth);
            };

            const handleMouseUp = () => {
              document.removeEventListener("mousemove", handleMouseMove);
              document.removeEventListener("mouseup", handleMouseUp);
              document.body.style.cursor = "";
            };

            document.addEventListener("mousemove", handleMouseMove);
            document.addEventListener("mouseup", handleMouseUp);
            document.body.style.cursor = "col-resize";
          }}
        />

        {/* Code Preview Area - Right Side */}
        <div className="flex-1 bg-white shadow-xl">
          {hasCode ? (
            <div className="flex h-full">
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
                          : activeTab.endsWith(".ts") ||
                            activeTab.endsWith(".tsx")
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
                    <div className="flex items-center justify-center h-full bg-gradient-to-br from-slate-50 to-blue-50">
                      <div className="text-center p-8">
                        <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center shadow-lg">
                          <FileIcon className="w-10 h-10 text-purple-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">
                          Select a file to view
                        </h3>
                        <p className="text-gray-600 max-w-sm mx-auto">
                          Choose a file from the explorer to see its contents in
                          the editor.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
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
          )}
        </div>
      </div>
    );
  }

  // Initial input interface
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center animate-fade-in px-8">
        <div className="text-center mb-6">
          <h1 className="text-6xl font-bold text-gray-900 mb-6 text-center font-display tracking-tight bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Build with Spark
          </h1>
          <p className="text-xl text-gray-600 mb-4 text-center max-w-3xl mx-auto leading-relaxed">
            Describe your website vision, and I'll transform it into beautiful,
            functional code
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="bg-white rounded-lg px-4 py-2 shadow-md border border-slate-200">
              <span className="text-sm text-gray-600">🎨 Custom Design</span>
            </div>
            <div className="bg-white rounded-lg px-4 py-2 shadow-md border border-slate-200">
              <span className="text-sm text-gray-600">⚡ Fast Generation</span>
            </div>
            <div className="bg-white rounded-lg px-4 py-2 shadow-md border border-slate-200">
              <span className="text-sm text-gray-600">🎤 Voice Input</span>
            </div>
          </div>
        </div>

        <div className="w-full flex items-center justify-center">
          <div className="relative w-full bg-white border-2 border-slate-200 shadow-2xl rounded-3xl px-8 py-3 hover:shadow-3xl transition-all duration-300 hover:border-purple-300">
            <Textarea
              ref={textareaRef}
              value={isListening ? transcript : inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={
                isListening
                  ? "🎤 Listening to your voice..."
                  : "Describe your dream website... (e.g. 'Create a modern portfolio site with dark theme')"
              }
              className="w-full min-h-[140px] max-h-[220px] text-lg bg-transparent border-none focus:ring-0 focus:outline-none font-sans resize-none pr-40 py-3 pl-3 placeholder-gray-400 leading-relaxed"
              disabled={isLoading || isListening}
              style={{ resize: "none", boxShadow: "none" }}
            />
            <div className="absolute right-8 bottom-6 flex flex-row gap-3">
              {isSupported && (
                <button
                  onClick={handleVoiceToggle}
                  className={`flex items-center justify-center rounded-full border-2 transition-all duration-300 shadow-lg hover:shadow-xl ${
                    isListening
                      ? "ring-4 ring-red-200 bg-red-50 border-red-300 hover:bg-red-100"
                      : "bg-slate-50 hover:bg-slate-100 border-slate-300 hover:border-slate-400"
                  }`}
                  style={{ width: 52, height: 52 }}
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
                className="flex items-center justify-center h-[52px] w-[52px] rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-purple-600 hover:from-purple-600 hover:via-blue-600 hover:to-purple-700 shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed p-0 border-2 border-white"
              >
                {isLoading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-3 border-white"></div>
                ) : (
                  <Send className="h-6 w-6" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {isListening && (
          <div className="mt-6 text-lg text-red-600 flex items-center gap-3 animate-pulse bg-red-50 px-6 py-3 rounded-full border border-red-200">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span className="font-semibold">
              Recording... Click the microphone to stop
            </span>
          </div>
        )}

        {isLoading && (
          <div className="mt-6 text-lg text-purple-600 flex items-center gap-3 bg-purple-50 px-8 py-4 rounded-full border border-purple-200 shadow-lg">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
              <div
                className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
                style={{ animationDelay: "0.1s" }}
              ></div>
              <div
                className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
                style={{ animationDelay: "0.2s" }}
              ></div>
            </div>
            <span className="font-semibold">
              Crafting your amazing website...
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
