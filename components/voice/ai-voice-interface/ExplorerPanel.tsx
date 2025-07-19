import React, { useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { FileNode } from "@/lib/types/fileNode";
import { FileTree } from "./FileTree";

interface ExplorerPanelProps {
  fileTree: FileNode[];
  onSelect: (path: string) => void;
  selectedPath: string | null;
  openFolders: { [key: string]: boolean };
  setOpenFolders: React.Dispatch<
    React.SetStateAction<{ [key: string]: boolean }>
  >;
  sidebarWidth: number;
  onSidebarResize: (width: number) => void;
}

export function ExplorerPanel({
  fileTree,
  onSelect,
  selectedPath,
  openFolders,
  setOpenFolders,
  sidebarWidth,
  onSidebarResize,
}: ExplorerPanelProps) {
  // Drag to resize logic
  const sidebarRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    function onMouseMove(e: MouseEvent) {
      if (isDragging.current && sidebarRef.current) {
        const newWidth = Math.max(
          180,
          Math.min(
            500,
            e.clientX - sidebarRef.current.getBoundingClientRect().left
          )
        );
        onSidebarResize(newWidth);
      }
    }
    function onMouseUp() {
      isDragging.current = false;
      document.body.style.cursor = "";
    }
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };
  }, [onSidebarResize]);

  return (
    <div
      ref={sidebarRef}
      className="relative h-full bg-[#252526] border-r border-[#3e3e42] overflow-y-auto"
      style={{ width: sidebarWidth }}
    >
      <div className="p-3 border-b border-[#3e3e42]">
        <h3 className="text-[#c7c7c7] font-semibold text-sm uppercase tracking-wider">
          Explorer
        </h3>
      </div>
      <div className="p-2">
        <div className="mb-2">
          <div className="flex items-center gap-2 text-[#c7c7c7] font-mono text-sm px-2 py-1">
            <ChevronDown className="w-4 h-4" />
            <span>PROJECT</span>
          </div>
        </div>
        <FileTree
          nodes={fileTree}
          onSelect={onSelect}
          selectedPath={selectedPath}
          openFolders={openFolders}
          setOpenFolders={setOpenFolders}
        />
      </div>
      {/* Drag handle */}
      <div
        className="absolute top-0 right-0 w-2 h-full cursor-col-resize z-20"
        onMouseDown={() => {
          isDragging.current = true;
          document.body.style.cursor = "col-resize";
        }}
        style={{ userSelect: "none" }}
      />
    </div>
  );
}
