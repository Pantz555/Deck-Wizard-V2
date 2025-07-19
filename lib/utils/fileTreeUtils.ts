import { FileNode } from "@/lib/types/fileNode";

export function buildFileTree(fileMap: { [filename: string]: string }): FileNode[] {
    const root: FileNode[] = [];

    // Sort files to ensure consistent ordering
    const sortedFiles = Object.entries(fileMap).sort(([a], [b]) =>
        a.localeCompare(b)
    );

    sortedFiles.forEach(([path, content]) => {
        const parts = path.split("/").filter(Boolean);
        let currentLevel = root;

        parts.forEach((part, idx) => {
            const isFile = idx === parts.length - 1;
            const currentPath = parts.slice(0, idx + 1).join("/");

            // Find existing node at current level
            let existingNode = currentLevel.find((node) => node.name === part);

            if (!existingNode) {
                // Create new node
                const newNode: FileNode = {
                    name: part,
                    type: isFile ? "file" : "folder",
                    path: currentPath,
                    ...(isFile ? { content } : { children: [] }),
                };

                currentLevel.push(newNode);
                existingNode = newNode;
            }

            // Move to next level if it's a folder
            if (!isFile && existingNode.children) {
                currentLevel = existingNode.children;
            }
        });
    });

    // Sort function: folders first, then files, both alphabetically
    const sortNodes = (nodes: FileNode[]): FileNode[] => {
        return nodes.sort((a, b) => {
            if (a.type !== b.type) {
                return a.type === "folder" ? -1 : 1;
            }
            return a.name.localeCompare(b.name);
        });
    };

    // Recursively sort all levels
    const sortRecursively = (nodes: FileNode[]): FileNode[] => {
        const sorted = sortNodes(nodes);
        return sorted.map((node) => {
            if (node.type === "folder" && node.children) {
                return {
                    ...node,
                    children: sortRecursively(node.children),
                };
            }
            return node;
        });
    };

    return sortRecursively(root);
}
