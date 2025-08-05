"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { modifyProject } from "@/lib/actions/projects";

export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  suggestions?: string[]
}

export interface BusinessProfile {
  businessType?: string
  targetAudience?: string
  uniqueValue?: string
  goals?: string
  completeness: number
}

export interface WebsiteData {
  hero: {
    title: string
    subtitle: string
    ctaText: string
  }
  about: {
    title: string
    content: string
  }
  services: Array<{
    title: string
    description: string
    icon: string
  }>
  contact: {
    phone?: string
    email?: string
    address?: string
  }
}

export function useAIWebsiteBuilder() {
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hi! I'm Spark AI ✨ Ready to help you build or modify your website. What would you like to create or change?",
      timestamp: new Date(),
    },
  ])

  const [fileMap, setFileMap] = useState<{ [filename: string]: string }>({})
  const [selectedFile, setSelectedFile] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [currentCode, setCurrentCode] = useState<{ [filename: string]: string }>({})
  const [fileTree, setFileTree] = useState<any[]>([]) // Change type to any[] to match buildFileTree return
  const [isModifying, setIsModifying] = useState(false)

  const sendMessage = async (
    content: string,
    projectId?: string,
    currentCodeParam?: { [filename: string]: string }
  ) => {
    setIsLoading(true)

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])

    try {
      // Use the parameter or state
      const codeToModify = currentCodeParam || currentCode

      // Determine if this is a modification request
      const isModification = projectId && codeToModify && Object.keys(codeToModify).length > 0

      if (isModification) {
        // Use the server action directly for modifications
        const result = await modifyProject({
          message: content,
          projectId,
          currentCode: codeToModify,
          conversationHistory: messages.slice(-5), // Last 5 messages for context
        });

        // Add AI response message
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: result.message || "I've updated your project",
          timestamp: new Date(),
        }

        setMessages(prev => [...prev, aiMessage])

        if (result.success && result.updatedCode) {
          // Update the current code state
          setCurrentCode(result.updatedCode);

          // Update file map for the editor
          setFileMap(result.updatedCode);

          // Update file tree - this is crucial for new pages to show up
          if (result.updatedFileTree) {
            setFileTree(result.updatedFileTree);
          }

          // If a new file was added and no file is currently selected, select it
          const newFiles = Object.keys(result.modifiedFiles || {});
          if (newFiles.length > 0 && !selectedFile) {
            setSelectedFile(newFiles[0]);
          }

          console.log('✅ Project updated:', result.message);
          console.log('🌳 File tree updated:', result.updatedFileTree);

          return {
            type: 'modification',
            updatedCode: result.updatedCode,
            modifiedFiles: result.modifiedFiles,
            summary: result.summary,
            validationWarnings: result.validationWarnings
          }
        } else {
          throw new Error(result.error || 'Failed to modify project')
        }
      } else {
        // For new projects, use the conversation API
        const response = await fetch("/api/ai/conversation", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: content,
            conversationHistory: messages.slice(-5),
          }),
        })

        if (!response.ok) {
          throw new Error(`API request failed: ${response.statusText}`)
        }

        const data = await response.json()

        // Add AI response message
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.message,
          timestamp: new Date(),
        }

        setMessages(prev => [...prev, aiMessage])

        // Parse files from the message
        const files = parseFilesFromMessage(data.message)
        if (Object.keys(files).length > 0) {
          setFileMap(files)

          // If no file is selected, select the first one
          if (!selectedFile && Object.keys(files).length > 0) {
            setSelectedFile(Object.keys(files)[0])
          }
        }

        return {
          type: 'creation',
          files
        }
      }
    } catch (error) {
      console.error("Error sending message:", error)

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
        timestamp: new Date(),
      }

      setMessages(prev => [...prev, errorMessage])

      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const handleAIModify = async (message: string, projectId: string) => {
    setIsModifying(true);

    // Add user message to chat
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: message,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])

    try {
      const result = await modifyProject({
        message,
        projectId,
        currentCode,
        conversationHistory: messages.slice(-5) // Last 5 messages for context
      });

      // Add AI response message
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: result.message || "I've updated your project",
        timestamp: new Date(),
      }

      setMessages(prev => [...prev, aiMessage])

      if (result.success && result.updatedCode) {
        // Update state immediately
        setCurrentCode(result.updatedCode);

        // Update file map for the editor
        setFileMap(result.updatedCode);

        // Update file tree - this is crucial for new pages to show up
        if (result.updatedFileTree) {
          setFileTree(result.updatedFileTree);
        }

        // If a new file was added, consider selecting it
        const newFiles = Object.keys(result.modifiedFiles || {});
        if (newFiles.length > 0) {
          // Check if any new files were added (not just modified)
          const actuallyNewFiles = newFiles.filter(file => !currentCode[file]);
          if (actuallyNewFiles.length > 0 && !selectedFile) {
            setSelectedFile(actuallyNewFiles[0]);
          }
        }

        console.log('✅ Project updated:', result.message);
        console.log('📁 Modified files:', Object.keys(result.modifiedFiles || {}));
        console.log('🌳 File tree updated:', result.updatedFileTree);

        return result;
      } else {
        console.error('❌ Failed to update:', result.error || result.message);
        throw new Error(result.error || 'Failed to modify project')
      }
    } catch (error) {
      console.error('❌ Error:', error);

      // Add error message to chat
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Sorry, I encountered an error while modifying your project. Please try again.",
        timestamp: new Date(),
      }

      setMessages(prev => [...prev, errorMessage])

      throw error;
    } finally {
      setIsModifying(false);
    }
  };

  // Add a function to manually update the code and file tree
  const updateProjectData = (newCode: { [filename: string]: string }, newFileTree: any[]) => {
    setCurrentCode(newCode);
    setFileMap(newCode);
    setFileTree(newFileTree);
  };

  return {
    messages,
    fileMap,
    selectedFile,
    setSelectedFile,
    sendMessage,
    isLoading,
    currentCode,
    setCurrentCode,
    fileTree,
    setFileTree,
    isModifying,
    handleAIModify,
    updateProjectData, // Export this function for external updates
  }
}

// Helper function to parse files from AI response
function parseFilesFromMessage(message: string): { [filename: string]: string } {
  const files: { [filename: string]: string } = {}

  // Match code blocks with file paths
  const codeBlockRegex = /```([^\n]*)\n([\s\S]*?)```/g
  let match

  while ((match = codeBlockRegex.exec(message)) !== null) {
    const [, filePath, content] = match
    if (filePath && content) {
      // Clean up the file path
      const cleanPath = filePath.trim()
      if (cleanPath && !cleanPath.includes(' ')) {
        files[cleanPath] = content.trim()
      }
    }
  }

  return files
}
