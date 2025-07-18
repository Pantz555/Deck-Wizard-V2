"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Send } from "lucide-react"
import { ConversationDisplay } from "./conversation-display"
import { WebsitePreview } from "./website-preview"
import { MicrophoneButton } from "./microphone-button"
import { useAIWebsiteBuilder } from "@/hooks/use-ai-website-builder"
import { useVoiceRecognition } from "@/hooks/use-voice-recognition"
import { WebsiteGenerationProgress } from "@/components/website-generator/website-generation-progress"

export function AIVoiceInterface() {
  const [inputText, setInputText] = useState("")
  const { messages, businessProfile, websiteData, isLoading, currentStage, isBuilding, sendMessage } =
    useAIWebsiteBuilder()

  const { isListening, transcript, startListening, stopListening, isSupported } = useVoiceRecognition()

  const handleSendMessage = async () => {
    if (inputText.trim()) {
      await sendMessage(inputText.trim())
      setInputText("")
    }
  }

  const handleSuggestionClick = async (suggestion: string) => {
    await sendMessage(suggestion)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening()
      if (transcript) {
        setInputText(transcript)
      }
    } else {
      startListening()
    }
  }

  // Show building progress when building
  if (isBuilding) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-pink-50">
        <WebsiteGenerationProgress isGenerating={true} businessType={businessProfile.businessType} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Create Your Website with AI</h1>
          <p className="text-xl text-gray-600">Tell me about your business and I'll build you a beautiful website</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Left Column - Conversation */}
          <div className="space-y-6">
            <Card className="h-[500px]">
              <CardContent className="p-0 h-full">
                <ConversationDisplay
                  messages={messages}
                  isLoading={isLoading}
                  onSuggestionClick={handleSuggestionClick}
                />
              </CardContent>
            </Card>

            {/* Input Area */}
            <Card>
              <CardContent className="p-4">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Textarea
                      value={isListening ? transcript : inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder={isListening ? "Listening..." : "Type your message or use voice input..."}
                      className="min-h-[60px] pr-12 resize-none"
                      disabled={isLoading || isListening}
                    />
                    {isSupported && (
                      <MicrophoneButton
                        isListening={isListening}
                        onToggle={handleVoiceToggle}
                        className="absolute right-2 top-2"
                      />
                    )}
                  </div>
                  <Button
                    onClick={handleSendMessage}
                    disabled={isLoading || (!inputText.trim() && !transcript)}
                    size="lg"
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>

                {isListening && (
                  <div className="mt-2 text-sm text-purple-600 flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    Listening... Click the mic again to stop
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Progress Indicator */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Progress: Stage {currentStage} of 4</span>
                  <span>{businessProfile.completeness}% Complete</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div
                    className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${businessProfile.completeness}%` }}
                  ></div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Website Preview */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Live Website Preview</h3>
                <WebsitePreview websiteData={websiteData} />
              </CardContent>
            </Card>

            {/* Business Profile Summary */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Business Profile</h3>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-gray-500">Business Type:</span>
                    <p className="text-gray-900">{businessProfile.businessType || "Not specified"}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Target Audience:</span>
                    <p className="text-gray-900">{businessProfile.targetAudience || "Not specified"}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Unique Value:</span>
                    <p className="text-gray-900">{businessProfile.uniqueValue || "Not specified"}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Goals:</span>
                    <p className="text-gray-900">{businessProfile.goals || "Not specified"}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
