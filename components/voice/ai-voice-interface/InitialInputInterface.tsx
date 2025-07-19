import React from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import { MicrophoneButton } from "../microphone-button";

interface InitialInputInterfaceProps {
  inputText: string;
  setInputText: (text: string) => void;
  isListening: boolean;
  transcript: string;
  isLoading: boolean;
  onSendMessage: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
  onVoiceToggle: () => void;
  isSupported: boolean;
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
  projectName?: string;
  isExistingProject?: boolean;
}

export function InitialInputInterface({
  inputText,
  setInputText,
  isListening,
  transcript,
  isLoading,
  onSendMessage,
  onKeyPress,
  onVoiceToggle,
  isSupported,
  textareaRef,
}: InitialInputInterfaceProps) {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center animate-fade-in px-8">
        <div className="text-center mb-6">
          <h1 className="text-6xl font-bold text-gray-900 mb-6 text-center font-display tracking-tight bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Build with Spark
          </h1>
          <p className="text-xl text-gray-600 mb-4 text-center max-w-3xl mx-auto leading-relaxed">
            Describe your website vision, and I'll transform it into beautiful,
            functional code
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="bg-white rounded-lg px-4 py-2 shadow-md border border-slate-200">
              <span className="text-sm text-gray-600">🎨 Custom Design</span>
            </div>
            <div className="bg-white rounded-lg px-4 py-2 shadow-md border border-slate-200">
              <span className="text-sm text-gray-600">⚡ Fast Generation</span>
            </div>
            <div className="bg-white rounded-lg px-4 py-2 shadow-md border border-slate-200">
              <span className="text-sm text-gray-600">🎤 Voice Input</span>
            </div>
          </div>
        </div>

        <div className="w-full flex items-center justify-center">
          <div className="relative w-full bg-white border-2 border-slate-200 shadow-2xl rounded-3xl px-8 py-3 hover:shadow-3xl transition-all duration-300 hover:border-purple-300">
            <Textarea
              ref={textareaRef}
              value={isListening ? transcript : inputText}
              onChange={(e) => !isListening && setInputText(e.target.value)}
              onKeyPress={onKeyPress}
              placeholder={
                isListening
                  ? "🎤 Listening to your voice... Speak now"
                  : "Describe your dream website... (e.g. 'Create a modern portfolio site with dark theme')"
              }
              className={`w-full min-h-[140px] max-h-[220px] text-lg bg-transparent border-none focus:ring-0 focus:outline-none font-sans resize-none pr-44 py-3 pl-3 placeholder-gray-400 leading-relaxed transition-all duration-200 ${
                isListening ? "text-red-700" : ""
              }`}
              disabled={isLoading}
              readOnly={isListening}
              style={{ resize: "none", boxShadow: "none" }}
            />
            <div className="absolute right-8 bottom-6 flex flex-row gap-3">
              {/* Always show microphone button for now - will be conditional later */}
              <button
                onClick={onVoiceToggle}
                className={`flex items-center justify-center rounded-full border-2 transition-all duration-300 shadow-lg hover:shadow-xl ${
                  isListening
                    ? "ring-4 ring-red-200 bg-red-50 border-red-300 hover:bg-red-100 animate-pulse"
                    : "bg-slate-50 hover:bg-slate-100 border-slate-300 hover:border-slate-400"
                }`}
                style={{ width: 52, height: 52 }}
                title={
                  isSupported ? "Voice input" : "Voice input not supported"
                }
              >
                <MicrophoneButton
                  isListening={isListening}
                  onToggle={onVoiceToggle}
                />
              </button>
              <Button
                onClick={onSendMessage}
                disabled={
                  isLoading || (!inputText.trim() && !transcript.trim())
                }
                size="lg"
                className="flex items-center justify-center h-[52px] w-[52px] rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-purple-600 hover:from-purple-600 hover:via-blue-600 hover:to-purple-700 shadow-2xl hover:shadow-3xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed p-0 border-2 border-white"
              >
                {isLoading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-3 border-white"></div>
                ) : (
                  <Send className="h-6 w-6" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {isListening && (
          <div className="mt-6 text-lg text-red-600 flex items-center gap-3 animate-pulse bg-red-50 px-6 py-3 rounded-full border border-red-200">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
            <span className="font-semibold">
              🎤 Recording... Click the microphone to stop and send
            </span>
          </div>
        )}

        {isLoading && (
          <div className="mt-6 text-lg text-purple-600 flex items-center gap-3 bg-purple-50 px-8 py-4 rounded-full border border-purple-200 shadow-lg">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
              <div
                className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
                style={{ animationDelay: "0.1s" }}
              ></div>
              <div
                className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
                style={{ animationDelay: "0.2s" }}
              ></div>
            </div>
            <span className="font-semibold">
              Crafting your amazing website...
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
