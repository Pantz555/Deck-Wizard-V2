import React from "react";
import { ChevronDown, ChevronRight, Folder as FolderIcon } from "lucide-react";
import { FileNode } from "@/lib/types/fileNode";
import { getFileIconComponent } from "./FileIcons";

interface FileTreeProps {
  nodes: FileNode[];
  onSelect: (path: string) => void;
  selectedPath: string | null;
  openFolders: { [key: string]: boolean };
  setOpenFolders: React.Dispatch<
    React.SetStateAction<{ [key: string]: boolean }>
  >;
  depth?: number;
}

export function FileTree({
  nodes,
  onSelect,
  selectedPath,
  openFolders,
  setOpenFolders,
  depth = 0,
}: FileTreeProps) {
  const handleToggle = (path: string) => {
    setOpenFolders((prev) => ({ ...prev, [path]: !prev[path] }));
  };

  return (
    <div className="select-none">
      {nodes.map((node) => {
        const isOpen = openFolders[node.path];

        if (node.type === "folder") {
          return (
            <div key={node.path}>
              <button
                onClick={() => handleToggle(node.path)}
                className="flex items-center gap-1 font-mono text-sm text-[#c7c7c7] hover:text-white hover:bg-[#2a2d2e] px-2 py-1 w-full text-left transition-colors duration-150"
                style={{ paddingLeft: `${depth * 16 + 8}px` }}
                tabIndex={0}
                aria-expanded={isOpen}
                aria-label={`Toggle folder ${node.name}`}
              >
                {isOpen ? (
                  <ChevronDown className="w-4 h-4 text-[#c7c7c7]" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-[#c7c7c7]" />
                )}
                <FolderIcon
                  className={`w-4 h-4 mr-1 ${
                    isOpen ? "text-[#dcb67a]" : "text-[#6a6a6a]"
                  }`}
                />
                <span className="truncate">{node.name}</span>
              </button>
              {isOpen && node.children && (
                <FileTree
                  nodes={node.children}
                  onSelect={onSelect}
                  selectedPath={selectedPath}
                  openFolders={openFolders}
                  setOpenFolders={setOpenFolders}
                  depth={depth + 1}
                />
              )}
            </div>
          );
        }

        // Only files are selectable
        return (
          <button
            key={node.path}
            onClick={() => onSelect(node.path)}
            className={`flex items-center gap-1 text-left w-full px-2 py-1 font-mono text-sm transition-colors duration-150 ${
              selectedPath === node.path
                ? "bg-[#37373d] text-[#ffffff] border-l-2 border-[#007acc]"
                : "hover:bg-[#2a2d2e] text-[#c7c7c7] hover:text-white"
            }`}
            style={{ paddingLeft: `${depth * 16 + 32}px` }}
            tabIndex={0}
            aria-current={selectedPath === node.path ? "page" : undefined}
            aria-label={`Open file ${node.name}`}
          >
            {getFileIconComponent(node.name)}
            <span className="truncate">{node.name}</span>
          </button>
        );
      })}
    </div>
  );
}
