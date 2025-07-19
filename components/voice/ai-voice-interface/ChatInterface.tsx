import React, { useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import { MicrophoneButton } from "../microphone-button";

interface ChatInterfaceProps {
  messages: any[];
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
}

export function ChatInterface({
  messages,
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
}: ChatInterfaceProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 to-blue-50 border-r border-slate-200 shadow-lg">
      {/* Chat Header */}
      <div className="p-2 border-b border-slate-200 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <span className="text-lg font-bold">✨</span>
          </div>
          <div>
            <h2 className="text-xl font-bold">Spark AI</h2>
            <p className="text-sm text-purple-100">Your AI Website Builder</p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
        {messages.length === 0 && (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">🚀</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Ready to build!
            </h3>
            <p className="text-gray-600 max-w-sm mx-auto">
              Tell me what kind of website you'd like to create and I'll
              generate the code for you.
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${
              message.role === "user" ? "justify-end" : "justify-start"
            } animate-fade-in`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-5 py-3 shadow-md ${
                message.role === "user"
                  ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white"
                  : "bg-white text-gray-900 border border-slate-200"
              }`}
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {message.content}
              </p>
              <div
                className={`text-xs mt-2 ${
                  message.role === "user" ? "text-purple-100" : "text-gray-500"
                }`}
              >
                {new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-white rounded-2xl px-5 py-3 shadow-md border border-slate-200">
              <div className="flex items-center space-x-3">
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
                <span className="text-sm text-gray-600 font-medium">
                  Crafting your website...
                </span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-6 border-t border-slate-200 bg-white">
        <div className="relative">
          <Textarea
            ref={textareaRef}
            value={isListening ? transcript : inputText}
            onChange={(e) => !isListening && setInputText(e.target.value)}
            onKeyPress={onKeyPress}
            placeholder={
              isListening
                ? "🎤 Listening... Speak now"
                : "Ask for changes or describe new features..."
            }
            className={`w-full min-h-[80px] max-h-[160px] text-sm border-2 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none pr-28 py-4 pl-4 placeholder-gray-500 transition-all duration-200 ${
              isListening
                ? "bg-red-50 border-red-200 text-red-900"
                : "bg-slate-50 border-slate-200"
            }`}
            disabled={isLoading}
            readOnly={isListening}
          />
          <div className="absolute right-3 bottom-3 flex items-center gap-2">
            {/* Always show microphone button for now - will be conditional later */}
            <button
              onClick={onVoiceToggle}
              className={`p-2 rounded-full transition-all duration-200 ${
                isListening
                  ? "bg-red-100 ring-2 ring-red-500 hover:bg-red-200 animate-pulse"
                  : "bg-slate-100 hover:bg-slate-200 border border-slate-300"
              }`}
              title={isSupported ? "Voice input" : "Voice input not supported"}
            >
              <MicrophoneButton
                isListening={isListening}
                onToggle={onVoiceToggle}
              />
            </button>
            <Button
              onClick={onSendMessage}
              disabled={isLoading || (!inputText.trim() && !transcript.trim())}
              size="sm"
              className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed p-0"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
        {isListening && (
          <div className="mt-3 text-sm text-red-600 flex items-center gap-2 animate-pulse">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
            <span className="font-medium">
              🎤 Recording... Click the mic to stop and send
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
