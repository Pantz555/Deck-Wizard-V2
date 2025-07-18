"use client"

import { useEffect, useRef } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bot, User, Loader2 } from "lucide-react"
import type { Message } from "@/hooks/use-ai-website-builder"

interface ConversationDisplayProps {
  messages: Message[]
  isLoading: boolean
  onSuggestionClick: (suggestion: string) => void
}

export function ConversationDisplay({ messages, isLoading, onSuggestionClick }: ConversationDisplayProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
  }, [messages])

  return (
    <ScrollArea className="h-full p-4" ref={scrollAreaRef}>
      <div className="space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
            {message.role === "assistant" && (
              <Avatar className="w-8 h-8 bg-purple-100">
                <AvatarFallback>
                  <Bot className="w-4 h-4 text-purple-600" />
                </AvatarFallback>
              </Avatar>
            )}

            <div className={`max-w-[80%] ${message.role === "user" ? "order-first" : ""}`}>
              <div
                className={`rounded-lg px-4 py-2 ${
                  message.role === "user" ? "bg-purple-600 text-white ml-auto" : "bg-gray-100 text-gray-900"
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              </div>

              {message.suggestions && message.suggestions.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {message.suggestions.map((suggestion, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => onSuggestionClick(suggestion)}
                      className="text-xs h-7"
                    >
                      {suggestion}
                    </Button>
                  ))}
                </div>
              )}
            </div>

            {message.role === "user" && (
              <Avatar className="w-8 h-8 bg-blue-100">
                <AvatarFallback>
                  <User className="w-4 h-4 text-blue-600" />
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3 justify-start">
            <Avatar className="w-8 h-8 bg-purple-100">
              <AvatarFallback>
                <Bot className="w-4 h-4 text-purple-600" />
              </AvatarFallback>
            </Avatar>
            <div className="bg-gray-100 rounded-lg px-4 py-2">
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm text-gray-600">Thinking...</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </ScrollArea>
  )
}
