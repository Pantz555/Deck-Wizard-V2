import React from "react";
import { FileText as FileIcon, FileJson, FileCode } from "lucide-react";

export function getFileIconComponent(filename: string) {
  const ext = filename.split(".").pop()?.toLowerCase();
  switch (ext) {
    case "js":
    case "jsx":
    case "ts":
    case "tsx":
      return <FileCode className="w-4 h-4 mr-1 text-[#7ee787]" />;
    case "json":
      return <FileJson className="w-4 h-4 mr-1 text-[#fbc02d]" />;
    case "css":
    case "html":
    case "md":
      return <FileIcon className="w-4 h-4 mr-1 text-[#90caf9]" />;
    default:
      return <FileIcon className="w-4 h-4 mr-1 text-[#c7c7c7]" />;
  }
}
