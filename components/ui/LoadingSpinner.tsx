import { Sparkles } from "lucide-react";

export function LoadingSpinner({ text = "Loading..." }: { text?: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex items-center space-x-2">
        <Sparkles className="h-6 w-6 animate-spin text-purple-600" />
        <span>{text}</span>
      </div>
    </div>
  );
}
