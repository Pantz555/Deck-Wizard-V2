"use client"

import { useState, useEffect, useCallback } from "react"

// Extend Window interface to include SpeechRecognition
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export function useVoiceRecognition() {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [interimTranscript, setInterimTranscript] = useState("")
  const [recognition, setRecognition] = useState<any>(null)
  const [isSupported, setIsSupported] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

      console.log("SpeechRecognition available:", !!SpeechRecognition)

      if (SpeechRecognition) {
        setIsSupported(true)
        const recognitionInstance = new SpeechRecognition()

        recognitionInstance.continuous = true
        recognitionInstance.interimResults = true
        recognitionInstance.lang = "en-US"

        recognitionInstance.onresult = (event: any) => {
          let finalTranscript = ""
          let interimTranscript = ""

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcriptPart = event.results[i][0].transcript
            if (event.results[i].isFinal) {
              finalTranscript += transcriptPart
            } else {
              interimTranscript += transcriptPart
            }
          }

          if (finalTranscript) {
            setTranscript(prev => prev + finalTranscript)
          }
          setInterimTranscript(interimTranscript)
        }

        recognitionInstance.onerror = (event: any) => {
          console.error("Speech recognition error:", event.error)
          setIsListening(false)
        }

        recognitionInstance.onend = () => {
          setIsListening(false)
        }

        setRecognition(recognitionInstance)
      } else {
        console.log("Speech recognition not supported in this browser")
        setIsSupported(false)
      }
    }
  }, [])

  const startListening = useCallback(() => {
    if (recognition && !isListening) {
      setTranscript("")
      setInterimTranscript("")
      setIsListening(true)
      recognition.start()
    }
  }, [recognition, isListening])

  const stopListening = useCallback(() => {
    if (recognition && isListening) {
      recognition.stop()
      setIsListening(false)
    }
  }, [recognition, isListening])

  const clearTranscript = useCallback(() => {
    setTranscript("")
    setInterimTranscript("")
  }, [])

  const getCurrentTranscript = useCallback(() => {
    return transcript + interimTranscript
  }, [transcript, interimTranscript])

  return {
    isListening,
    transcript,
    interimTranscript,
    getCurrentTranscript,
    startListening,
    stopListening,
    clearTranscript,
    isSupported,
  }
}
