import React from "react";

interface TabBarProps {
  openTabs: string[];
  activeTab: string | null;
  onTabSelect: (path: string) => void;
  onTabClose: (path: string) => void;
}

export function TabBar({
  openTabs,
  activeTab,
  onTabSelect,
  onTabClose,
}: TabBarProps) {
  const getFileName = (path: string) => path.split("/").pop() || path;

  return (
    <div className="flex bg-[#2d2d30] border-b border-[#3e3e42] overflow-x-auto">
      {openTabs.map((tab) => (
        <div
          key={tab}
          className={`flex items-center min-w-0 px-3 py-2 border-r border-[#3e3e42] cursor-pointer transition-colors duration-150 ${
            activeTab === tab
              ? "bg-[#1e1e1e] text-white border-t-2 border-t-[#007acc]"
              : "bg-[#2d2d30] text-[#c7c7c7] hover:bg-[#37373d]"
          }`}
          onClick={() => onTabSelect(tab)}
        >
          <span className="truncate text-sm font-mono max-w-[150px]">
            {getFileName(tab)}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onTabClose(tab);
            }}
            className="ml-2 hover:bg-[#464647] rounded p-1 transition-colors duration-150"
          >
            <span className="text-xs">×</span>
          </button>
        </div>
      ))}
    </div>
  );
}
