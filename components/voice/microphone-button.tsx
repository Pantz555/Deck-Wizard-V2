"use client";

import { Button } from "@/components/ui/button";
import { Mic, MicOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface MicrophoneButtonProps {
  isListening: boolean;
  onToggle: () => void;
  className?: string;
}

export function MicrophoneButton({
  isListening,
  onToggle,
  className,
}: MicrophoneButtonProps) {
  return (
    <div
      className={cn(
        "h-8 w-8 transition-colors flex items-center justify-center",
        isListening ? "text-red-600" : "text-gray-400",
        className
      )}
    >
      {isListening ? (
        <MicOff className="h-4 w-4" />
      ) : (
        <Mic className="h-4 w-4" />
      )}
    </div>
  );
}
