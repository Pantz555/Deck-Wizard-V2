import { useState } from "react";

export function useResizablePanels() {
    const [sidebarWidth, setSidebarWidth] = useState(320);
    const [chatWidth, setChatWidth] = useState(450);

    const handleChatResize = (e: React.MouseEvent) => {
        const startX = e.clientX;
        const startWidth = chatWidth;

        const handleMouseMove = (e: MouseEvent) => {
            const deltaX = e.clientX - startX;
            const newWidth = Math.max(350, Math.min(700, startWidth + deltaX));
            setChatWidth(newWidth);
        };

        const handleMouseUp = () => {
            document.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseup", handleMouseUp);
            document.body.style.cursor = "";
        };

        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", handleMouseUp);
        document.body.style.cursor = "col-resize";
    };

    return {
        sidebarWidth,
        setSidebarWidth,
        chatWidth,
        setChatWidth,
        handleChatResize,
    };
}
