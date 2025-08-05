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
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="p-4 border-b bg-gradient-to-r from-purple-50 to-blue-50">
        <h2 className="font-semibold text-gray-800">Spark AI Assistant</h2>
        <p className="text-sm text-gray-600">
          Describe changes you'd like to make to your website
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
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

      {/* Input area with modification hints */}
      <div className="p-4 border-t bg-gray-50">
        <div className="mb-2">
          <div className="text-xs text-gray-500 space-y-1">
            <p>💡 Try saying: "Make the header blue" or "Add a contact form"</p>
          </div>
        </div>

        <div className="flex items-end space-x-2">
          <div className="flex-1">
            <Textarea
              ref={textareaRef}
              value={isListening ? transcript : inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={onKeyPress}
              placeholder={
                isListening
                  ? "Listening... Speak your changes"
                  : "What would you like to change about your website?"
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
              rows={1}
              disabled={isLoading}
            />
          </div>

          <button
            onClick={onVoiceToggle}
            disabled={!isSupported || isLoading}
            className={`p-2 rounded-lg transition-colors ${
              isListening
                ? "bg-red-500 text-white"
                : "bg-gray-200 text-gray-600 hover:bg-gray-300"
            }`}
          >
            {isListening ? "🔴" : "🎤"}
          </button>

          <Button
            onClick={onSendMessage}
            disabled={isLoading || (!inputText.trim() && !transcript.trim())}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "..." : "Send"}
          </Button>
        </div>
      </div>
    </div>
  );
}
