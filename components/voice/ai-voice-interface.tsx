"use client";

import React, { useState, useRef, useEffect } from "react";
import { useAIWebsiteBuilder } from "@/hooks/use-ai-website-builder";
import { useVoiceRecognition } from "@/hooks/use-voice-recognition";
import { useTabs } from "@/hooks/useTabs";
import { useFolderState } from "@/hooks/useFolderState";
import { useResizablePanels } from "@/hooks/useResizablePanels";
import { buildFileTree } from "@/lib/utils/fileTreeUtils";
import { useRouter } from "next/navigation";
import {
  createProject,
  getProject,
  updateProject,
} from "@/lib/actions/projects"; // Add updateProject
import { supabase } from "@/lib/supabase/client";

// Component imports
import { ChatInterface } from "./ai-voice-interface/ChatInterface";
import { ExplorerPanel } from "./ai-voice-interface/ExplorerPanel";
import { TabBar } from "./ai-voice-interface/TabBar";
import { CodePreviewArea } from "./ai-voice-interface/CodePreviewArea";
import { InitialInputInterface } from "./ai-voice-interface/InitialInputInterface";

export function AIVoiceInterface({ projectId }: { projectId?: string }) {
  const [inputText, setInputText] = useState("");
  const [showChatInterface, setShowChatInterface] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const router = useRouter();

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

  // Add user fetching logic
  const [userId, setUserId] = useState<string | null>(null);
  useEffect(() => {
    supabase.auth
      .getUser()
      .then(({ data }) => setUserId(data?.user?.id ?? null));
  }, []);

  // Add these states
  const [projectLoaded, setProjectLoaded] = useState(false);
  const [dbFileMap, setDbFileMap] = useState<any>({});
  const [dbFileTree, setDbFileTree] = useState<any>(null);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);

  // Replace the direct Supabase call with the server action
  useEffect(() => {
    if (projectId) {
      const fetchProject = async () => {
        try {
          const projectData = await getProject(projectId);

          // Parse code if it's a string
          let code = projectData.code;
          if (typeof code === "string") {
            try {
              code = JSON.parse(code);
            } catch {
              code = {};
            }
          }

          setDbFileMap(code || {});
          setDbFileTree(projectData.file_tree || null);

          // Set show chat interface if project has initial prompt
          if (projectData.initial_prompt) {
            setShowChatInterface(true);
          }
        } catch (error) {
          console.error("Failed to fetch project:", error);
          // Optionally redirect to /create if project not found
          router.push("/create");
        } finally {
          setProjectLoaded(true);
        }
      };

      fetchProject();
    } else {
      setProjectLoaded(true);
    }
  }, [projectId, router]);

  const fileTree = projectId ? dbFileTree : buildFileTree(fileMap);
  const hasCode = projectId
    ? Object.keys(dbFileMap).length > 0
    : Object.keys(fileMap).length > 0;
  const codeMap = projectId ? dbFileMap : fileMap;

  // Add state to track edited files
  const [editedFiles, setEditedFiles] = useState<Record<string, string>>({});

  // Handler for code changes
  const [saveTimeout, setSaveTimeout] = useState<NodeJS.Timeout | null>(null);

  const handleCodeChange =
    (filePath: string) => (value: string | undefined) => {
      if (value !== undefined && projectId) {
        setEditedFiles((prev) => ({
          ...prev,
          [filePath]: value,
        }));

        // Auto-save after 2 seconds of no changes
        if (saveTimeout) clearTimeout(saveTimeout);
        const timeout = setTimeout(() => {
          handleCodeSave(filePath)(value);
        }, 2000);
        setSaveTimeout(timeout);
      }
    };

  // Handler for saving code changes
  const handleCodeSave = (filePath: string) => async (value: string) => {
    if (!projectId) return;

    try {
      // Update the local state
      setEditedFiles((prev) => ({
        ...prev,
        [filePath]: value,
      }));

      // Create updated file map
      const updatedFileMap = {
        ...codeMap,
        [filePath]: value,
      };

      // Update the database
      await updateProject(projectId, {
        code: updatedFileMap,
        file_tree: fileTree, // Keep the same file tree
      });

      // Update local state to reflect the save
      setDbFileMap(updatedFileMap);

      console.log(`Saved ${filePath} successfully`);
    } catch (error) {
      console.error(`Failed to save ${filePath}:`, error);
      // You might want to show a toast notification here
    }
  };

  // Get current code (edited version if available, otherwise original)
  const getCurrentCode = (filePath: string) => {
    return editedFiles[filePath] || codeMap[filePath] || "";
  };

  // Handlers
  const handleSendMessage = async () => {
    const messageText = isListening ? getCurrentTranscript() : inputText;
    if (!messageText.trim()) return;

    if (!projectId && userId) {
      // First prompt: send message for new project creation
      await sendMessage(messageText);
      setPendingPrompt(messageText);
      return;
    }

    if (projectId) {
      // For existing projects, send as modification request
      try {
        const result = await sendMessage(messageText, projectId, codeMap);

        if (result.type === "modification" && result.updatedCode) {
          // Update the local state with the new code
          setDbFileMap(result.updatedCode);

          // Show success message
          console.log("Code updated successfully:", result.summary);

          // Optionally show a toast notification
          // toast.success('Website updated successfully!');
        }

        // Clear input after sending
        setInputText("");
        clearTranscript();
      } catch (error) {
        console.error("Failed to send modification request:", error);
        // toast.error('Failed to update website. Please try again.');
      }
      return;
    }

    // For new projects without projectId but with existing code
    await sendMessage(messageText);
    setInputText("");
    clearTranscript();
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

  useEffect(() => {
    if (
      pendingPrompt &&
      Object.keys(fileMap).length > 0 &&
      fileTree &&
      userId
    ) {
      // Only run once per prompt
      (async () => {
        try {
          const newProjectId = await createProject({
            name: "My Project",
            prompt: pendingPrompt,
            code: fileMap,
            fileTree: fileTree,
            user_id: userId,
          });
          setPendingPrompt(null);
          router.replace(`/create/${newProjectId}`);
        } catch (error) {
          console.error("Failed to create project:", error);
          setPendingPrompt(null);
        }
      })();
    }
  }, [pendingPrompt, fileMap, fileTree, userId, router]);

  if (!projectLoaded) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  // Show chat + code interface after first message or when code exists
  if (projectId) {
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
                    fileMap={codeMap}
                    onCodeChange={handleCodeChange}
                    onCodeSave={handleCodeSave}
                    getCurrentCode={getCurrentCode}
                    readOnly={!projectId} // Only allow editing for saved projects
                  />
                </div>
              </div>
            </div>
          ) : (
            <CodePreviewArea
              hasCode={hasCode}
              activeTab={activeTab}
              fileMap={codeMap}
              onCodeChange={handleCodeChange}
              onCodeSave={handleCodeSave}
              getCurrentCode={getCurrentCode}
              readOnly={!projectId}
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
