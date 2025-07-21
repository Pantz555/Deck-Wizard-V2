"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"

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
      content: "Hello! I'm Spark AI. Your website has been generated! Want to make changes? Just describe what you'd like to modify - colors, layout, content, features, or anything else!",
      timestamp: new Date(),
    },
  ])

  const [websiteData, setWebsiteData] = useState<WebsiteData>({
    hero: {
      title: "Welcome to Your Business",
      subtitle: "We'll customize this based on your business",
      ctaText: "Get Started",
    },
    about: {
      title: "About Us",
      content: "Tell us about your business and we'll create compelling content.",
    },
    services: [],
    contact: {},
  })

  const [isLoading, setIsLoading] = useState(false)
  const [isBuilding, setIsBuilding] = useState(false)

  // --- Code Explorer State ---
  const [fileMap, setFileMap] = useState<{ [filename: string]: string }>({});
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  // Helper: Parse AI response for code blocks in Markdown (```filename\ncode\n```).
  // Also support code blocks where the filename is in a comment on the first line (e.g., // src/App.tsx)
  function parseFilesFromAIResponse(aiResponse: string): { [filename: string]: string } {
    const fileRegex = /```([\w\/.\-]*)\n([\s\S]*?)```/g;
    const files: { [filename: string]: string } = {};
    let match;
    while ((match = fileRegex.exec(aiResponse)) !== null) {
      let filename = match[1]?.trim();
      let code = match[2].trim();
      // If filename is missing or is a language (js, tsx, json, css, etc.), try to extract from first comment line
      if (!filename || /^[a-zA-Z0-9]+$/.test(filename)) {
        const commentMatch = code.match(/^\s*\/\/\s*([\w\/.\-]+)\s*\n/);
        if (commentMatch) {
          filename = commentMatch[1].trim();
          code = code.replace(/^\s*\/\/\s*[\w\/.\-]+\s*\n/, "");
        }
      }
      // If still no filename, fallback to numbered file
      if (!filename) {
        filename = `file${Object.keys(files).length + 1}.txt`;
      }
      files[filename] = code;
    }
    return files;
  }

  const sendMessage = useCallback(
    async (content: string) => {
      const userMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content,
        timestamp: new Date(),
      }

      const conversationHistory = [...messages, userMessage].map((msg) => ({
        role: msg.role,
        content: msg.content,
      }))

      setMessages((prev) => [...prev, userMessage])
      setIsLoading(true)

      try {
        const response = await fetch("/api/ai/conversation", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: content,
            conversationHistory,
          }),
        })

        if (!response.ok) throw new Error("Failed to get AI response")

        const data = await response.json()

        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.message,
          timestamp: new Date(),
        }

        setMessages((prev) => [...prev, aiMessage])

        // --- Parse and store code files if present ---
        const files = parseFilesFromAIResponse(data.message);
        if (Object.keys(files).length > 0) {
          setFileMap(files);
          setSelectedFile(Object.keys(files)[0]);
        }
      } catch (error) {
        console.error("Error sending message:", error)

        const fallbackMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "I'm having trouble connecting right now. Could you tell me more about your website?",
          timestamp: new Date(),
        }

        setMessages((prev) => [...prev, fallbackMessage])
      } finally {
        setIsLoading(false)
      }
    },
    [messages],
  )

  return {
    messages,
    websiteData,
    isLoading,
    isBuilding,
    sendMessage,
    fileMap,
    selectedFile,
    setSelectedFile,
  }
}
