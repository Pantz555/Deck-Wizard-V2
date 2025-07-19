import { useState, useEffect } from "react";

export interface UseTabsProps {
    selectedFile: string | null;
}

export function useTabs({ selectedFile }: UseTabsProps) {
    const [openTabs, setOpenTabs] = useState<string[]>([]);
    const [activeTab, setActiveTab] = useState<string | null>(null);

    const handleFileSelect = (path: string) => {
        setActiveTab(path);

        // Add to open tabs if not already there
        if (!openTabs.includes(path)) {
            setOpenTabs((prev) => [...prev, path]);
        }
    };

    const handleTabClose = (path: string) => {
        setOpenTabs((prev) => prev.filter((tab) => tab !== path));

        // If closing the active tab, switch to another tab or null
        if (activeTab === path) {
            const remainingTabs = openTabs.filter((tab) => tab !== path);
            const newActiveTab =
                remainingTabs.length > 0
                    ? remainingTabs[remainingTabs.length - 1]
                    : null;
            setActiveTab(newActiveTab);
        }
    };

    const handleTabSelect = (path: string) => {
        setActiveTab(path);
    };

    return {
        openTabs,
        activeTab,
        handleFileSelect,
        handleTabClose,
        handleTabSelect,
    };
}
