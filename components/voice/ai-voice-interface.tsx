"use client";

import React, { useState, useRef, useEffect } from "react";
import { useAIWebsiteBuilder } from "@/hooks/use-ai-website-builder";
import { useVoiceRecognition } from "@/hooks/use-voice-recognition";
import { useTabs } from "@/hooks/useTabs";
import { useFolderState } from "@/hooks/useFolderState";
import { useResizablePanels } from "@/hooks/useResizablePanels";
import { buildFileTree } from "@/lib/utils/fileTreeUtils";

// Component imports
import { ChatInterface } from "./ai-voice-interface/ChatInterface";
import { ExplorerPanel } from "./ai-voice-interface/ExplorerPanel";
import { TabBar } from "./ai-voice-interface/TabBar";
import { CodePreviewArea } from "./ai-voice-interface/CodePreviewArea";
import { InitialInputInterface } from "./ai-voice-interface/InitialInputInterface";

export function AIVoiceInterface() {
  const [inputText, setInputText] = useState("");
  const [showChatInterface, setShowChatInterface] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Hooks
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
    interimTranscript,
    getCurrentTranscript,
    startListening,
    stopListening,
    clearTranscript,
    isSupported,
  } = useVoiceRecognition();

  const { openFolders, setOpenFolders } = useFolderState(fileMap);
  const { sidebarWidth, setSidebarWidth, chatWidth, handleChatResize } =
    useResizablePanels();
  const {
    openTabs,
    activeTab,
    handleFileSelect,
    handleTabClose,
    handleTabSelect,
  } = useTabs({ selectedFile });

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = Math.min(textarea.scrollHeight, 200) + "px";
    }
  }, [inputText, transcript, isListening]);

  // Handlers
  const handleSendMessage = async () => {
    const messageText = isListening ? getCurrentTranscript() : inputText;
    if (messageText.trim()) {
      if (!showChatInterface) {
        setShowChatInterface(true);
      }

      // Stop listening if currently recording
      if (isListening) {
        stopListening();
      }

      await sendMessage(messageText);
      setInputText("");
      clearTranscript();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleVoiceToggle = () => {
    console.log("Voice toggle clicked", { isListening, isSupported });

    if (!isSupported) {
      alert(
        "Voice recognition is not supported in your browser. Please try using Chrome, Edge, or Safari."
      );
      return;
    }

    if (isListening) {
      stopListening();
      // Transfer the recorded transcript to input text
      const currentTranscript = getCurrentTranscript();
      if (currentTranscript) {
        setInputText(currentTranscript);
      }
    } else {
      // Clear input text when starting voice recording
      setInputText("");
      startListening();
    }
  };

  const onFileSelect = (path: string) => {
    setSelectedFile(path);
    handleFileSelect(path);
  };

  // Build file tree
  const fileTree = buildFileTree(fileMap);
  const hasCode = Object.keys(fileMap).length > 0;

  // Show chat + code interface after first message or when code exists
  if (showChatInterface || hasCode) {
    return (
      <div className="flex w-full h-screen  bg-gradient-to-br from-slate-50 to-blue-50">
        {/* Chat Interface - Left Side */}
        <div style={{ width: chatWidth }} className="flex-shrink-0 shadow-xl">
          <ChatInterface
            messages={messages}
            inputText={inputText}
            setInputText={setInputText}
            isListening={isListening}
            transcript={getCurrentTranscript()}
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
          onMouseDown={handleChatResize}
        />

        {/* Code Preview Area - Right Side */}
        <div className="flex-1 bg-white shadow-xl">
          {hasCode ? (
            <div className="flex h-full">
              <ExplorerPanel
                fileTree={fileTree}
                onSelect={onFileSelect}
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
                  <CodePreviewArea
                    hasCode={hasCode}
                    activeTab={activeTab}
                    fileMap={fileMap}
                  />
                </div>
              </div>
            </div>
          ) : (
            <CodePreviewArea
              hasCode={hasCode}
              activeTab={activeTab}
              fileMap={fileMap}
            />
          )}
        </div>
      </div>
    );
  }

  // Initial input interface
  return (
    <InitialInputInterface
      inputText={inputText}
      setInputText={setInputText}
      isListening={isListening}
      transcript={getCurrentTranscript()}
      isLoading={isLoading}
      onSendMessage={handleSendMessage}
      onKeyPress={handleKeyPress}
      onVoiceToggle={handleVoiceToggle}
      isSupported={isSupported}
      textareaRef={textareaRef}
    />
  );
}
