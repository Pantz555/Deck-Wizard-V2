"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import type { SpeechRecognition, SpeechRecognitionEvent, SpeechRecognitionErrorEvent } from "web-speech-api"

interface VoiceRecognitionHook {
  isSupported: boolean
  isRecording: boolean
  interimTranscript: string
  finalTranscript: string
  confidence: number
  error: string | null
  audioLevel: number
  startRecording: () => void
  stopRecording: () => void
  resetTranscription: () => void
}

export function useVoiceRecognition(): VoiceRecognitionHook {
  const [isSupported, setIsSupported] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [interimTranscript, setInterimTranscript] = useState("")
  const [finalTranscript, setFinalTranscript] = useState("")
  const [confidence, setConfidence] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [audioLevel, setAudioLevel] = useState(0)

  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const microphoneRef = useRef<MediaStreamAudioSourceNode | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const animationFrameRef = useRef<number | null>(null)
  const isStartingRef = useRef(false)
  const isStoppingRef = useRef(false)
  const restartTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Check browser support
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    setIsSupported(!!SpeechRecognition)
  }, [])

  // Audio level monitoring
  const updateAudioLevel = useCallback(() => {
    if (analyserRef.current) {
      const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount)
      analyserRef.current.getByteFrequencyData(dataArray)

      const average = dataArray.reduce((sum, value) => sum + value, 0) / dataArray.length
      setAudioLevel(average / 255)

      if (isRecording) {
        animationFrameRef.current = requestAnimationFrame(updateAudioLevel)
      }
    }
  }, [isRecording])

  // Audio monitoring setup
  const startAudioMonitoring = useCallback(async () => {
    try {
      console.log("Starting audio monitoring...")
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      })
      streamRef.current = stream

      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      const analyser = audioContext.createAnalyser()
      const microphone = audioContext.createMediaStreamSource(stream)

      analyser.fftSize = 256
      microphone.connect(analyser)

      audioContextRef.current = audioContext
      analyserRef.current = analyser
      microphoneRef.current = microphone

      updateAudioLevel()
    } catch (err) {
      console.error("Error accessing microphone:", err)
      setError("Microphone access denied. Please allow microphone permissions.")
    }
  }, [updateAudioLevel])

  const stopAudioMonitoring = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = null
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop()
      })
      streamRef.current = null
    }

    if (audioContextRef.current && audioContextRef.current.state !== "closed") {
      audioContextRef.current.close().catch(console.error)
      audioContextRef.current = null
    }

    microphoneRef.current = null
    analyserRef.current = null
    setAudioLevel(0)
  }, [])

  // Initialize speech recognition
  useEffect(() => {
    if (!isSupported) return

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()

    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = "en-US"

    recognition.onstart = () => {
      console.log("Speech recognition started")
      setIsRecording(true)
      setError(null)
      isStartingRef.current = false
    }

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let interim = ""
      let final = ""
      let maxConfidence = 0

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i]
        const transcript = result[0].transcript
        const conf = result[0].confidence || 0

        if (result.isFinal) {
          final += transcript
          maxConfidence = Math.max(maxConfidence, conf)
        } else {
          interim += transcript
        }
      }

      setInterimTranscript(interim)
      if (final) {
        setFinalTranscript((prev) => prev + final)
        setConfidence(maxConfidence)
      }

      // Handle voice commands
      const fullText = (finalTranscript + final + interim).toLowerCase()
      if (fullText.includes("submit") && final) {
        console.log("Voice command: submit detected")
        stopRecording()
      } else if (fullText.includes("start over")) {
        console.log("Voice command: start over detected")
        setFinalTranscript("")
        setInterimTranscript("")
      }
    }

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error("Speech recognition error:", event.error)

      // Handle different error types without showing error for normal aborts
      switch (event.error) {
        case "aborted":
          // Only show error if we weren't intentionally stopping
          if (!isStoppingRef.current) {
            console.log("Recognition aborted unexpectedly")
          }
          break
        case "not-allowed":
          setError("Microphone access denied. Please allow microphone permissions and refresh the page.")
          break
        case "no-speech":
          // Don't show error for no speech - just continue
          console.log("No speech detected, continuing to listen...")
          break
        case "audio-capture":
          setError("Audio capture failed. Please check your microphone.")
          break
        case "network":
          setError("Network error. Please check your internet connection.")
          break
        case "service-not-allowed":
          setError("Speech recognition service not available.")
          break
        default:
          console.log(`Speech recognition error: ${event.error}`)
      }

      setIsRecording(false)
      isStartingRef.current = false
      isStoppingRef.current = false
      stopAudioMonitoring()
    }

    recognition.onend = () => {
      console.log("Speech recognition ended")
      setIsRecording(false)
      setInterimTranscript("")
      isStartingRef.current = false
      isStoppingRef.current = false
      stopAudioMonitoring()

      // Auto-restart if we were recording (unless intentionally stopped)
      if (isRecording && !error && !isStoppingRef.current) {
        console.log("Auto-restarting recognition...")
        restartTimeoutRef.current = setTimeout(() => {
          if (recognitionRef.current && !isRecording) {
            try {
              recognitionRef.current.start()
            } catch (e) {
              console.log("Failed to restart recognition:", e)
            }
          }
        }, 100)
      }
    }

    recognitionRef.current = recognition

    return () => {
      if (recognition) {
        isStoppingRef.current = true
        recognition.abort()
      }
      stopAudioMonitoring()
      if (restartTimeoutRef.current) {
        clearTimeout(restartTimeoutRef.current)
      }
    }
  }, [isSupported, finalTranscript, isRecording, error, stopAudioMonitoring])

  const startRecording = useCallback(async () => {
    console.log("Starting recording...")

    if (!isSupported) {
      setError("Speech recognition not supported in this browser. Please use Chrome, Safari, or Edge.")
      return
    }

    if (isRecording || isStartingRef.current) {
      console.log("Already recording or starting")
      return
    }

    try {
      isStartingRef.current = true
      setError(null)
      setInterimTranscript("")

      // Start audio monitoring
      await startAudioMonitoring()

      // Start speech recognition with a small delay
      setTimeout(() => {
        if (recognitionRef.current && !isRecording) {
          try {
            recognitionRef.current.start()
          } catch (e) {
            console.error("Error starting recognition:", e)
            setError("Failed to start speech recognition. Please try again.")
            isStartingRef.current = false
          }
        }
      }, 100)
    } catch (err) {
      console.error("Error starting recording:", err)
      setError("Failed to start recording. Please check your microphone permissions.")
      isStartingRef.current = false
      stopAudioMonitoring()
    }
  }, [isSupported, isRecording, startAudioMonitoring, stopAudioMonitoring])

  const stopRecording = useCallback(() => {
    console.log("Stopping recording...")

    if (!isRecording || isStoppingRef.current) {
      console.log("Not recording or already stopping")
      return
    }

    isStoppingRef.current = true

    if (restartTimeoutRef.current) {
      clearTimeout(restartTimeoutRef.current)
      restartTimeoutRef.current = null
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch (e) {
        console.log("Recognition already stopped")
      }
    }

    setIsRecording(false)
    stopAudioMonitoring()
  }, [isRecording, stopAudioMonitoring])

  const resetTranscription = useCallback(() => {
    console.log("Resetting transcription...")
    setInterimTranscript("")
    setFinalTranscript("")
    setConfidence(0)
    setError(null)
  }, [])

  return {
    isSupported,
    isRecording,
    interimTranscript,
    finalTranscript,
    confidence,
    error,
    audioLevel,
    startRecording,
    stopRecording,
    resetTranscription,
  }
}
