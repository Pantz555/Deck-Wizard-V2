"use server";
import { supabase } from "@/lib/supabase/client";
import { buildFileTree } from "@/lib/utils/fileTreeUtils";
import { revalidatePath, revalidateTag } from "next/cache";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY
const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions"

async function fetchOpenAIChat(messages: any[]) {
    const response = await fetch(OPENAI_API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
            model: "gpt-4",
            messages,
            max_tokens: 4000,
            temperature: 0.3,
        }),
    })

    if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data.choices[0].message.content
}

function validateChanges(originalCode: any, modifiedFiles: any): boolean {
    let hasChanges = false

    for (const [filename, newContent] of Object.entries(modifiedFiles)) {
        const originalContent = originalCode[filename]

        if (!originalContent) {
            console.log(`New file detected: ${filename}`)
            hasChanges = true
        } else if (originalContent !== newContent) {
            console.log(`Changes detected in: ${filename}`)
            hasChanges = true
        }
    }

    return hasChanges
}

function validateModifications(
    modifiedFiles: { [filename: string]: string },
    originalCode: { [filename: string]: string },
    userRequest: string
): string[] {
    const warnings: string[] = []

    const pageKeywords = ['page', 'section', 'add', 'create']
    const requestsNewPage = pageKeywords.some(keyword =>
        userRequest.toLowerCase().includes(keyword)
    )

    if (requestsNewPage) {
        const appFile = modifiedFiles['src/App.tsx'] || originalCode['src/App.tsx']

        if (appFile) {
            const routeMatches = appFile.match(/<Route[^>]+path=["']([^"']+)["'][^>]*component=\{([^}]+)\}/g)

            if (routeMatches) {
                routeMatches.forEach(routeMatch => {
                    const pathMatch = routeMatch.match(/path=["']([^"']+)["']/)
                    const componentMatch = routeMatch.match(/component=\{([^}]+)\}/)

                    if (pathMatch && componentMatch) {
                        const path = pathMatch[1]
                        const componentName = componentMatch[1]

                        if (path === '/') return

                        const componentFileName = `src/pages/${componentName}.tsx`
                        const componentExists = originalCode[componentFileName] || modifiedFiles[componentFileName]

                        if (!componentExists) {
                            warnings.push(`Route "${path}" references component "${componentName}" but the file "${componentFileName}" was not found`)
                        }
                    }
                })
            }
        }
    }

    return warnings
}

export async function createProject({ name, prompt, code, fileTree, user_id }: {
    name: string,
    prompt: string,
    code: any,
    fileTree: any,
    user_id: string
}) {
    const { data, error } = await supabase
        .from("projects")
        .insert([
            {
                name,
                user_id,
                initial_prompt: prompt,
                code,
                file_tree: fileTree,
            },
        ])
        .select("id")
        .single();

    if (error) throw error;
    return data.id;
}

export async function getProject(projectId: string) {
    const { data, error } = await supabase
        .from("projects")
        .select("code, file_tree, name, initial_prompt")
        .eq("id", projectId)
        .single();

    if (error) {
        console.error("Error fetching project:", error);
        throw error;
    }

    return data;
}

export async function updateProject(projectId: string, updates: { code?: any; file_tree?: any }) {
    const { data, error } = await supabase
        .from('projects')
        .update({
            ...updates,
            updated_at: new Date().toISOString(),
        })
        .eq('id', projectId)
        .select()
        .single()

    if (error) {
        console.error('Error updating project:', error)
        throw error
    }

    return data
}

export async function modifyProject({
    message,
    projectId,
    currentCode,
    conversationHistory = []
}: {
    message: string;
    projectId: string;
    currentCode: any;
    conversationHistory?: any[];
}) {
    try {
        // Validation
        if (!message || !projectId || !currentCode) {
            throw new Error("Message, projectId, and currentCode are required");
        }

        const isPageCreationRequest = /\b(?:add|create|make|build)\s+(?:a\s+)?(?:new\s+)?(?:page|section|component)\b/i.test(message)

        let systemPrompt = `You are Spark AI, an expert React/TypeScript developer specializing in code modifications.

TASK: Modify existing website code based on user requests.

CURRENT WEBSITE CODE:
${JSON.stringify(currentCode, null, 2)}

MODIFICATION RULES:
1. ONLY modify the specific parts the user mentions
2. Keep existing file structure unless explicitly asked to change it
3. Maintain all working functionality
4. Preserve the overall design system and component structure
5. When changing colors, update CSS classes consistently across all files
6. When adding features, integrate them seamlessly with existing design
7. When removing features, clean up related code properly
8. Maintain TypeScript types and React best practices

CRITICAL FOR NEW FEATURES/PAGES:
- If user asks to "add a page" or "create a section", you MUST create the actual component file
- Don't just add routes - create the complete implementation
- For new pages: Create the page component with proper content, styling, and functionality
- For new sections: Add them to existing components with proper HTML structure
- Always include proper imports, exports, and TypeScript types
- CRITICAL: If you add a route, you MUST also create the corresponding page/ file with realistic content. Do NOT skip this step.

CRITICAL: You MUST respond with a valid JSON object wrapped in \`\`\`json code blocks.

RESPONSE FORMAT:
\`\`\`json
{
  "message": "Brief description of what was created/modified",
  "modifiedFiles": {
    "src/pages/ServicesPage.tsx": "complete new component with content",
    "src/App.tsx": "updated routing if needed"
  },
  "summary": "Detailed summary of all files created and changes made"
}
\`\`\`

USER REQUEST: "${message}"`

        if (isPageCreationRequest) {
            systemPrompt += `

SPECIAL INSTRUCTION FOR PAGE/COMPONENT CREATION:
The user is requesting to create a new page or component. You MUST:

1. Create the actual component file with complete implementation
2. Add proper routing if it's a page
3. Update navigation if needed
4. Include realistic content, not just placeholders
5. Use the same styling patterns as existing components
6. Add proper TypeScript types and interfaces

Remember: Create COMPLETE implementations, not just route additions!`
        }

        const openaiMessages = [
            { role: "system", content: systemPrompt },
            ...conversationHistory.slice(-6),
            { role: "user", content: message },
        ]

        const response = await fetchOpenAIChat(openaiMessages)

        // Parse AI response
        let aiResponse
        try {
            const jsonMatch = response.match(/```json\s*([\s\S]*?)\s*```/) ||
                response.match(/```\s*\{[\s\S]*?\}\s*```/) ||
                response.match(/\{[\s\S]*\}/)

            if (jsonMatch) {
                const jsonContent = jsonMatch[1] || jsonMatch[0]
                aiResponse = JSON.parse(jsonContent)
            } else {
                throw new Error("No valid JSON found in AI response")
            }
        } catch (parseError) {
            throw new Error("Failed to parse AI response")
        }

        // Validate response structure
        if (!aiResponse.modifiedFiles || typeof aiResponse.modifiedFiles !== 'object') {
            throw new Error("Invalid response structure from AI")
        }

        // Validate changes
        const hasActualChanges = validateChanges(currentCode, aiResponse.modifiedFiles)
        if (!hasActualChanges) {
            return {
                success: false,
                message: "No changes were made",
                modifiedFiles: {},
                updatedCode: currentCode,
            }
        }

        // Merge files
        const updatedCode = {
            ...currentCode,
            ...aiResponse.modifiedFiles
        }

        // Generate file tree
        const updatedFileTree = buildFileTree(updatedCode)

        // Validate modifications
        const validationWarnings = validateModifications(aiResponse.modifiedFiles, currentCode, message)

        // Update database
        const updatedProject = await updateProject(projectId, {
            code: updatedCode,
            file_tree: updatedFileTree
        })

        // More comprehensive cache invalidation
        revalidatePath('/create');
        revalidatePath(`/create/${projectId}`);

        return {
            success: true,
            message: aiResponse.message || "Successfully updated your website",
            modifiedFiles: aiResponse.modifiedFiles,
            summary: aiResponse.summary,
            updatedCode,
            updatedFileTree,
            validationWarnings: validationWarnings.length > 0 ? validationWarnings : undefined,
            timestamp: new Date().toISOString(),
        }

    } catch (error) {
        console.error("Modification error:", error)
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
            message: "Failed to modify project",
        }
    }
}