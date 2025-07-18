"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mic, MicOff, Send, X, Edit3 } from "lucide-react"

interface LiveTranscriptionProps {
  interimTranscript: string
  finalTranscript: string
  confidence: number
  isRecording: boolean
  onEdit: (editedText: string) => void
  onSubmit: (text: string) => void
  onCancel: () => void
}

export function LiveTranscription({
  interimTranscript,
  finalTranscript,
  confidence,
  isRecording,
  onEdit,
  onSubmit,
  onCancel,
}: LiveTranscriptionProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedText, setEditedText] = useState("")

  // Update edited text when final transcript changes
  useEffect(() => {
    if (finalTranscript && !isEditing) {
      setEditedText(finalTranscript)
    }
  }, [finalTranscript, isEditing])

  const handleEdit = () => {
    setIsEditing(true)
    setEditedText(finalTranscript)
  }

  const handleSaveEdit = () => {
    setIsEditing(false)
    onEdit(editedText)
  }

  const handleSubmit = () => {
    const textToSubmit = isEditing ? editedText : finalTranscript
    if (textToSubmit.trim()) {
      onSubmit(textToSubmit)
    }
  }

  const handleCancel = () => {
    setIsEditing(false)
    setEditedText(finalTranscript)
    onCancel()
  }

  const getConfidenceColor = (conf: number) => {
    if (conf >= 0.8) return "bg-green-100 text-green-800 border-green-200"
    if (conf >= 0.6) return "bg-yellow-100 text-yellow-800 border-yellow-200"
    return "bg-red-100 text-red-800 border-red-200"
  }

  const getConfidenceLabel = (conf: number) => {
    if (conf >= 0.8) return "High Confidence"
    if (conf >= 0.6) return "Medium Confidence"
    return "Low Confidence"
  }

  return (
    <Card className="w-full border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            {isRecording ? (
              <>
                <Mic className="w-5 h-5 text-red-500 animate-pulse" />
                <span className="text-purple-700">Live Transcription</span>
              </>
            ) : (
              <>
                <MicOff className="w-5 h-5 text-gray-500" />
                <span className="text-purple-700">Voice Input Complete</span>
              </>
            )}
          </CardTitle>

          {confidence > 0 && (
            <Badge className={getConfidenceLabel(confidence)}>
              {getConfidenceLabel(confidence)} ({Math.round(confidence * 100)}%)
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Live transcription display */}
        {isRecording && (
          <div className="p-3 bg-white rounded-lg border border-purple-200 min-h-[60px]">
            <div className="text-sm text-gray-600 mb-1">Speaking...</div>
            <div className="text-gray-800">
              {finalTranscript && <span className="text-gray-900 font-medium">{finalTranscript}</span>}
              {interimTranscript && <span className="text-gray-500 italic">{interimTranscript}</span>}
              {!finalTranscript && !interimTranscript && <span className="text-gray-400">Start speaking...</span>}
            </div>
          </div>
        )}

        {/* Final transcript editing */}
        {!isRecording && finalTranscript && (
          <div className="space-y-3">
            {isEditing ? (
              <div className="space-y-2">
                <label className="text-sm font-medium text-purple-700">Edit your message:</label>
                <Textarea
                  value={editedText}
                  onChange={(e) => setEditedText(e.target.value)}
                  className="min-h-[100px] border-purple-200 focus:border-purple-400"
                  placeholder="Edit your transcribed text..."
                />
                <div className="flex gap-2">
                  <Button onClick={handleSaveEdit} size="sm" className="bg-green-600 hover:bg-green-700">
                    Save Changes
                  </Button>
                  <Button onClick={() => setIsEditing(false)} variant="outline" size="sm">
                    Cancel Edit
                  </Button>
                </div>
              </div>
            ) : (
              <div className="p-3 bg-white rounded-lg border border-purple-200">
                <div className="flex items-start justify-between mb-2">
                  <div className="text-sm text-gray-600">Your message:</div>
                  <Button
                    onClick={handleEdit}
                    variant="ghost"
                    size="sm"
                    className="h-6 px-2 text-purple-600 hover:text-purple-700"
                  >
                    <Edit3 className="w-3 h-3 mr-1" />
                    Edit
                  </Button>
                </div>
                <div className="text-gray-900">{finalTranscript}</div>
              </div>
            )}
          </div>
        )}

        {/* Action buttons */}
        {!isRecording && finalTranscript && (
          <div className="flex gap-2 pt-2">
            <Button
              onClick={handleSubmit}
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            >
              <Send className="w-4 h-4 mr-2" />
              Send Message
            </Button>
            <Button
              onClick={handleCancel}
              variant="outline"
              className="border-gray-300 text-gray-600 hover:bg-gray-50 bg-transparent"
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
          </div>
        )}

        {/* Voice commands help */}
        {isRecording && (
          <div className="text-xs text-purple-600 bg-purple-100 p-2 rounded">
            💡 Voice commands: Say "submit" to send, "start over" to clear, or just stop talking when done
          </div>
        )}
      </CardContent>
    </Card>
  )
}
