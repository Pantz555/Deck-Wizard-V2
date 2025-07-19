import { useState, useEffect } from "react";

export function useFolderState(fileMap: { [filename: string]: string }) {
    const [openFolders, setOpenFolders] = useState<{ [key: string]: boolean }>({});

    // Auto-open root folders when files are first generated
    useEffect(() => {
        if (
            Object.keys(fileMap).length > 0 &&
            Object.keys(openFolders).length === 0
        ) {
            const initialOpenFolders: { [key: string]: boolean } = {};
            Object.keys(fileMap).forEach((path) => {
                const parts = path.split("/");
                if (parts.length > 1) {
                    // Open first level folders
                    initialOpenFolders[parts[0]] = true;
                }
            });
            setOpenFolders(initialOpenFolders);
        }
    }, [fileMap, openFolders]);

    return {
        openFolders,
        setOpenFolders,
    };
}
