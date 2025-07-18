"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mic, MicOff, Send } from "lucide-react"

interface Message {
  id: string
  sender: "user" | "ai"
  text: string
  timestamp: Date
  suggestions?: string[]
}

export function VoiceInputInterface() {
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [conversationStep, setConversationStep] = useState(0)
  const [websitePreview, setWebsitePreview] = useState<any>(null)

  const recognitionRef = useRef<any>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const conversationFlow = [
    {
      ai: "Welcome to Spark! I'm your AI assistant. To start, please tell me about your business. What do you do?",
      suggestions: ["I run a coffee shop", "I'm a freelance designer", "I have a restaurant"],
    },
    {
      ai: "That sounds great! What makes your business unique? What sets you apart from competitors?",
      suggestions: ["We use organic ingredients", "We offer 24/7 service", "We have expert staff"],
    },
    {
      ai: "Perfect! Now, what are the main services or products you'd like to highlight on your website?",
      suggestions: ["Coffee and pastries", "Web design services", "Italian cuisine"],
    },
    {
      ai: "Excellent! I'm now generating your website. Let me create something beautiful for you...",
      suggestions: [],
    },
  ]

  useEffect(() => {
    // Add initial AI message
    if (messages.length === 0) {
      addMessage("ai", conversationFlow[0].ai, conversationFlow[0].suggestions)
    }
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Initialize speech recognition
    if (typeof window !== "undefined") {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = true
        recognitionRef.current.interimResults = true

        recognitionRef.current.onresult = (event: any) => {
          let finalTranscript = ""
          for (let i = event.resultIndex; i < event.results.length; i++) {
            if (event.results[i].isFinal) {
              finalTranscript += event.results[i][0].transcript
            }
          }
          if (finalTranscript) {
            setTranscript(finalTranscript)
          }
        }

        recognitionRef.current.onerror = (event: any) => {
          console.error("Speech recognition error:", event.error)
          setIsRecording(false)
        }

        recognitionRef.current.onend = () => {
          setIsRecording(false)
        }
      }
    }
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const addMessage = (sender: "user" | "ai", text: string, suggestions?: string[]) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      sender,
      text,
      timestamp: new Date(),
      suggestions,
    }
    setMessages((prev) => [...prev, newMessage])
  }

  const handleSendMessage = useCallback(
    (text: string) => {
      if (!text.trim()) return

      // Add user message
      addMessage("user", text)

      // Process AI response
      setTimeout(() => {
        const nextStep = conversationStep + 1
        if (nextStep < conversationFlow.length) {
          const response = conversationFlow[nextStep]
          addMessage("ai", response.ai, response.suggestions)
          setConversationStep(nextStep)

          // Generate website preview on final step
          if (nextStep === conversationFlow.length - 1) {
            setTimeout(() => {
              setWebsitePreview({
                title: "Your Beautiful Website",
                description: "Based on our conversation, I've created a stunning website for your business.",
                image: "/placeholder.svg?height=400&width=600&text=Generated+Website+Preview",
              })
            }, 2000)
          }
        }
      }, 1000)

      setTranscript("")
    },
    [conversationStep],
  )

  const startRecording = () => {
    if (recognitionRef.current) {
      setIsRecording(true)
      recognitionRef.current.start()
    }
  }

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setIsRecording(false)
      if (transcript) {
        handleSendMessage(transcript)
      }
    }
  }

  const handleMicClick = () => {
    if (isRecording) {
      stopRecording()
    } else {
      startRecording()
    }
  }

  const handleDemoInput = () => {
    const demoInputs = [
      "I run a coffee shop that specializes in artisanal coffee and fresh pastries",
      "We source our beans directly from farmers and roast them in-house daily",
      "Coffee, espresso drinks, fresh pastries, and light lunch options",
    ]

    const currentInput = demoInputs[conversationStep] || demoInputs[0]
    handleSendMessage(currentInput)
  }

  return (
    <div className="flex flex-col h-full max-h-[600px]">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.sender === "user" ? "bg-purple-600 text-white" : "bg-gray-100 text-gray-900"
              }`}
            >
              <p className="text-sm">{message.text}</p>
              {message.suggestions && message.suggestions.length > 0 && (
                <div className="mt-2 space-y-1">
                  {message.suggestions.map((suggestion, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="text-xs h-6 mr-1 bg-transparent"
                      onClick={() => handleSendMessage(suggestion)}
                    >
                      {suggestion}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {websitePreview && (
          <Card className="mt-4">
            <CardContent className="p-4">
              <h3 className="font-semibold text-lg mb-2">{websitePreview.title}</h3>
              <p className="text-gray-600 mb-4">{websitePreview.description}</p>
              <div className="bg-gray-100 rounded-lg p-4">
                <img
                  src={websitePreview.image || "/placeholder.svg"}
                  alt="Website Preview"
                  className="w-full h-48 object-cover rounded"
                />
              </div>
              <div className="mt-4 flex gap-2">
                <Button size="sm">Edit Website</Button>
                <Button variant="outline" size="sm">
                  Publish
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t p-4">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Button
                variant={isRecording ? "destructive" : "outline"}
                size="icon"
                onClick={handleMicClick}
                className="shrink-0"
              >
                {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </Button>

              <div className="flex-1 text-center">
                {isRecording ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-600">Listening...</span>
                  </div>
                ) : transcript ? (
                  <span className="text-sm text-gray-900">{transcript}</span>
                ) : (
                  <span className="text-sm text-gray-500">Click the microphone to speak</span>
                )}
              </div>

              {transcript && (
                <Button size="icon" onClick={() => handleSendMessage(transcript)} className="shrink-0">
                  <Send className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 text-center">
          <Button variant="outline" size="sm" onClick={handleDemoInput}>
            Try Demo Input
          </Button>
        </div>
      </div>
    </div>
  )
}
