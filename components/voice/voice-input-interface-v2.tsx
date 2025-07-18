"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { MicrophoneButton } from "./microphone-button"
import { ConversationDisplay } from "./conversation-display"
import type { Message } from "./conversation-display"
import type { useWebsiteBuilder } from "@/hooks/use-website-builder"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Terminal } from "lucide-react"
import type { SpeechRecognition } from "web-speech-api"

// This is the same mock conversation flow from the previous version.
const getConversationFlow = (dispatch: ReturnType<typeof useWebsiteBuilder>["dispatch"]) => ({
  initial: {
    response: "Welcome to Spark! I'm your AI assistant. To start, please tell me about your business. What do you do?",
  },
  "business-description": {
    response: "That's a great start! I've drafted a headline for your site. What makes your business unique?",
    action: (transcript: string) =>
      dispatch({ type: "SET_HERO", content: { headline: `The Best ${transcript}`, subheadline: "" } }),
    suggestions: ["Our unique process", "Our expert team", "Our pricing"],
  },
  "unique-selling-point": {
    response: "Excellent! I've added that as a subheadline. Now, what are the top 3 services you'd like to feature?",
    action: (transcript: string) =>
      dispatch({ type: "UPDATE_CONTENT", componentId: "hero", content: { subheadline: transcript } }),
  },
  "services-list": {
    response: "Perfect. I'm adding those services now. Your new website is coming to life!",
    action: (transcript: string) => {
      const services = transcript.split(",").map((s) => s.trim())
      services.forEach((service) => {
        dispatch({
          type: "ADD_SERVICE",
          service: { name: service, description: `A detailed description for ${service}.` },
        })
      })
    },
  },
  final: {
    response: "I've finalized the initial design. You can now jump into the editor to make manual adjustments.",
  },
})

export function VoiceInputInterface({ dispatch }: { dispatch: ReturnType<typeof useWebsiteBuilder>["dispatch"] }) {
  const [isRecording, setIsRecording] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [conversation, setConversation] = useState<Message[]>([])
  const [conversationStep, setConversationStep] = useState(0)
  const [error, setError] = useState<string | null>(null)

  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const finalTranscriptRef = useRef<string>("")

  const conversationFlow = getConversationFlow(dispatch)

  const addMessage = (sender: "user" | "ai", text: string, suggestions?: string[]) => {
    setConversation((prev) => [...prev, { sender, text, suggestions }])
  }

  const handleAIResponse = useCallback(
    (userTranscript: string) => {
      const flowKeys = Object.keys(conversationFlow) as (keyof typeof conversationFlow)[]
      const currentStepKey = flowKeys[conversationStep]
      const currentStep = conversationFlow[currentStepKey]

      if (currentStep?.action) {
        currentStep.action(userTranscript)
      }

      const nextStepKey = flowKeys[conversationStep + 1] || "final"
      const nextStep = conversationFlow[nextStepKey]

      setTimeout(() => {
        addMessage("ai", nextStep.response, nextStep.suggestions)
        setConversationStep((prev) => prev + 1)
        setIsProcessing(false)
      }, 1500)
    },
    [conversationStep, conversationFlow],
  )

  const processTranscript = useCallback(
    (text: string) => {
      if (text.trim()) {
        addMessage("user", text)
        setIsProcessing(true)
        handleAIResponse(text)
      }
      setTranscript("")
      finalTranscriptRef.current = ""
    },
    [handleAIResponse],
  )

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      setError("Speech recognition not supported in this browser. Please try Chrome or Safari.")
      return
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = "en-US"

    recognition.onresult = (event) => {
      let interimTranscript = ""
      finalTranscriptRef.current = ""
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscriptRef.current += event.results[i][0].transcript
        } else {
          interimTranscript += event.results[i][0].transcript
        }
      }
      setTranscript(finalTranscriptRef.current + interimTranscript)
    }

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error)
      setError(`Speech recognition error: ${event.error}`)
      setIsRecording(false)
    }

    recognition.onend = () => {
      setIsRecording(false)
      if (finalTranscriptRef.current.trim()) {
        processTranscript(finalTranscriptRef.current)
      }
    }

    recognitionRef.current = recognition
  }, [processTranscript])

  const toggleRecording = async () => {
    if (isRecording) {
      recognitionRef.current?.stop()
    } else {
      try {
        // Request microphone permission
        await navigator.mediaDevices.getUserMedia({ audio: true })
        setError(null)
        finalTranscriptRef.current = ""
        setTranscript("")
        recognitionRef.current?.start()
        setIsRecording(true)
      } catch (err) {
        setError("Microphone access denied. Please allow microphone access in your browser settings.")
      }
    }
  }

  useEffect(() => {
    addMessage("ai", conversationFlow.initial.response)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="flex flex-col h-full w-full">
      <ConversationDisplay conversation={conversation} onSuggestionClick={processTranscript} />
      <div className="mt-auto pt-8 flex flex-col items-center justify-center">
        {error && (
          <Alert variant="destructive" className="mb-4 max-w-md">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <MicrophoneButton
          isRecording={isRecording}
          isProcessing={isProcessing}
          onClick={toggleRecording}
          disabled={isProcessing}
        />
        <p className="mt-4 text-lg text-muted-foreground h-8">
          {transcript || (isRecording && "Listening...") || (isProcessing && "Thinking...") || "Click the mic to start"}
        </p>
      </div>
    </div>
  )
}
