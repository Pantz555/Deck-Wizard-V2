// app/api/ai/modify/route.ts
import { NextRequest, NextResponse } from "next/server"
import { updateProject } from "@/lib/actions/projects"
import { buildFileTree } from "@/lib/utils/fileTreeUtils"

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
            model: "gpt-4", // Use GPT-4 for better code modifications
            messages,
            max_tokens: 4000,
            temperature: 0.3, // Lower temperature for more consistent modifications
        }),
    })

    if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data.choices[0].message.content
}

function extractFilesFromResponse(response: string): { [filename: string]: string } {
    const files: { [filename: string]: string } = {}

    // Method 1: Look for code blocks with file paths
    const fileBlockRegex = /```(?:typescript|tsx|jsx|js|css|html|json)?\s*(?:\/\/\s*filepath:\s*([^\n]+)|([^.\s\n]+\.[a-zA-Z]+))\s*\n([\s\S]*?)```/g
    let match

    while ((match = fileBlockRegex.exec(response)) !== null) {
        const filename = (match[1] || match[2])?.trim()
        const content = match[3]?.trim()

        if (filename && content && filename.includes('.')) {
            files[filename] = content
            console.log(`Extracted file: ${filename}`)
        }
    }

    // Method 2: Look for explicit file mentions with better patterns
    const explicitFileRegex = /(?:File|Component|Page|Updated|Modified|Created):\s*`?([^:\n`]+\.[a-zA-Z]+)`?\s*\n```(?:typescript|tsx|jsx|js|css|html)?\s*([\s\S]*?)```/gi

    while ((match = explicitFileRegex.exec(response)) !== null) {
        const filename = match[1]?.trim()
        const content = match[2]?.trim()

        if (filename && content) {
            files[filename] = content
            console.log(`Extracted explicit file: ${filename}`)
        }
    }

    // Method 3: Look for file blocks with ** formatting
    const boldFileRegex = /\*\*([^*\n]+\.[a-zA-Z]+)\*\*\s*\n```(?:typescript|tsx|jsx|js|css|html)?\s*([\s\S]*?)```/gi

    while ((match = boldFileRegex.exec(response)) !== null) {
        const filename = match[1]?.trim()
        const content = match[2]?.trim()

        if (filename && content) {
            files[filename] = content
            console.log(`Extracted bold file: ${filename}`)
        }
    }

    // Method 4: Look for generic code blocks and try to identify files
    const genericCodeRegex = /```(?:typescript|tsx|jsx|js|css|html)?\s*([\s\S]*?)```/g
    const codeBlocks = []

    while ((match = genericCodeRegex.exec(response)) !== null) {
        const content = match[1]?.trim()
        if (content) {
            codeBlocks.push(content)
        }
    }

    // Try to match code blocks with file mentions in the text
    codeBlocks.forEach(codeBlock => {
        // Look for file mentions before this code block
        const beforeText = response.substring(0, response.indexOf(codeBlock))
        const fileMatch = beforeText.match(/([a-zA-Z0-9/_-]+\.[a-zA-Z]+)(?:\s|:|\n)*$/)

        if (fileMatch) {
            const filename = fileMatch[1].trim()
            if (!files[filename] && filename.includes('.')) {
                files[filename] = codeBlock
                console.log(`Matched generic code block to file: ${filename}`)
            }
        }
    })

    console.log(`Total files extracted: ${Object.keys(files).length}`)
    return files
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
            console.log(`Original length: ${originalContent.length}, New length: ${(newContent as string).length}`)
            hasChanges = true
        }
    }

    return hasChanges
}

function validateModifications(modifiedFiles: { [filename: string]: string }, originalCode: { [filename: string]: string }, userRequest: string): string[] {
    const warnings: string[] = []

    // Check if user requested a new page
    const pageKeywords = ['page', 'section', 'add', 'create']
    const requestsNewPage = pageKeywords.some(keyword =>
        userRequest.toLowerCase().includes(keyword)
    )

    if (requestsNewPage) {
        // Look for route additions in App.tsx or router files
        const appFile = modifiedFiles['src/App.tsx'] || originalCode['src/App.tsx']

        if (appFile) {
            // Extract all routes from the updated App.tsx
            const routeMatches = appFile.match(/<Route[^>]+path=["']([^"']+)["'][^>]*component=\{([^}]+)\}/g)

            if (routeMatches) {
                routeMatches.forEach(routeMatch => {
                    const pathMatch = routeMatch.match(/path=["']([^"']+)["']/)
                    const componentMatch = routeMatch.match(/component=\{([^}]+)\}/)

                    if (pathMatch && componentMatch) {
                        const path = pathMatch[1]
                        const componentName = componentMatch[1]

                        // Skip root path validation
                        if (path === '/') return

                        // Check if component exists in current code or modified files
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

export async function POST(request: NextRequest) {
    try {
        const {
            message,
            projectId,
            currentCode,
            conversationHistory = []
        } = await request.json()

        if (!message || !projectId || !currentCode) {
            return NextResponse.json(
                { error: "Message, projectId, and currentCode are required" },
                { status: 400 }
            )
        }

        // Check if this is a page creation request
        const isPageCreationRequest = /\b(?:add|create|make|build)\s+(?:a\s+)?(?:new\s+)?(?:page|section|component)\b/i.test(message)

        // Create a modification-specific system prompt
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

IMPORTANT:
- Return COMPLETE file contents for any modified files
- When creating new pages/components, include realistic content and proper structure
- Only include files that were actually changed or created
- Ensure all modifications are compatible with the existing codebase
- If adding routes, make sure the corresponding components exist
- Use the same design patterns and styling approach as existing code
- Do not include any text outside the JSON code block
- Make sure the JSON is valid and properly formatted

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

EXAMPLE STRUCTURE for a new page:
\`\`\`json
{
  "message": "Created a complete Services page with routing",
  "modifiedFiles": {
    "src/pages/ServicesPage.tsx": "import React from 'react';\\nimport MainLayout from '../layouts/MainLayout';\\n\\nconst ServicesPage: React.FC = () => {\\n  return (\\n    <MainLayout>\\n      <div className=\\"container mx-auto px-4 py-8\\">\\n        <h1 className=\\"text-4xl font-bold mb-6\\">Our Services</h1>\\n        <div className=\\"grid md:grid-cols-2 lg:grid-cols-3 gap-6\\">\\n          {/* Add actual service items here */}\\n        </div>\\n      </div>\\n    </MainLayout>\\n  );\\n};\\n\\nexport default ServicesPage;",
    "src/App.tsx": "updated app file with new route..."
  },
  "summary": "Created ServicesPage component and added routing"
}
\`\`\`

Remember: Create COMPLETE implementations, not just route additions!`
        }

        systemPrompt += `

Analyze the request and create/modify ALL necessary files for a complete implementation. Respond ONLY with the JSON code block.`

        const openaiMessages = [
            { role: "system", content: systemPrompt },
            ...conversationHistory.slice(-6), // Keep last 6 messages for context
            { role: "user", content: message },
        ]

        const response = await fetchOpenAIChat(openaiMessages)

        // Parse the AI response with enhanced error handling
        let aiResponse
        try {
            console.log("Raw AI Response:", response)

            // First try to find a JSON block
            const jsonMatch = response.match(/```json\s*([\s\S]*?)\s*```/) ||
                response.match(/```\s*\{[\s\S]*?\}\s*```/) ||
                response.match(/\{[\s\S]*\}/)

            if (jsonMatch) {
                const jsonContent = jsonMatch[1] || jsonMatch[0]
                console.log("Extracted JSON:", jsonContent)
                aiResponse = JSON.parse(jsonContent)
            } else {
                console.log("No JSON found, using manual extraction")
                // Manual extraction
                const extractedFiles = extractFilesFromResponse(response)

                if (Object.keys(extractedFiles).length === 0) {
                    throw new Error("No files could be extracted from AI response")
                }

                aiResponse = {
                    message: "I made some modifications to your website",
                    modifiedFiles: extractedFiles,
                    summary: response
                }
            }
        } catch (parseError) {
            console.error("JSON parsing error:", parseError)
            console.log("Attempting manual file extraction...")

            // Enhanced fallback - try to extract code blocks manually
            const extractedFiles = extractFilesFromResponse(response)

            if (Object.keys(extractedFiles).length === 0) {
                throw new Error("Failed to extract any modifications from AI response")
            }

            aiResponse = {
                message: "I made some modifications to your website",
                modifiedFiles: extractedFiles,
                summary: response
            }
        }

        console.log("Parsed AI Response:", aiResponse)

        // Validate the response structure
        if (!aiResponse.modifiedFiles || typeof aiResponse.modifiedFiles !== 'object') {
            throw new Error("Invalid response structure from AI")
        }

        // Validate that actual changes were made
        const hasActualChanges = validateChanges(currentCode, aiResponse.modifiedFiles)

        if (!hasActualChanges) {
            console.warn("No actual changes detected in AI response")
            return NextResponse.json({
                message: "I didn't find any specific changes to make. Could you be more specific about what you'd like to modify?",
                modifiedFiles: {},
                summary: "No changes were made",
                updatedCode: currentCode,
                timestamp: new Date().toISOString(),
            })
        }

        // Merge the modified files with existing code
        const updatedCode = {
            ...currentCode,
            ...aiResponse.modifiedFiles
        }

        // Generate updated file tree
        const updatedFileTree = buildFileTree(updatedCode)

        // Add validation for page creation with updated logic
        const validationWarnings = validateModifications(aiResponse.modifiedFiles, currentCode, message)
        if (validationWarnings.length > 0) {
            console.warn("Validation warnings:", validationWarnings)
        }

        console.log("Updated code:", {
            message: aiResponse.message,
            modifiedFiles: aiResponse.modifiedFiles,
            summary: aiResponse.summary,
            updatedCode,
        })

        // Update the project in the database with both code and file_tree
        const updatedProject = await updateProject(projectId, {
            code: updatedCode,
            file_tree: updatedFileTree
        })

        console.log("Database update result:", updatedProject)

        return NextResponse.json({
            message: aiResponse.message || "Successfully updated your website",
            modifiedFiles: aiResponse.modifiedFiles,
            summary: aiResponse.summary,
            updatedCode,
            updatedFileTree,
            validationWarnings: validationWarnings.length > 0 ? validationWarnings : undefined,
            timestamp: new Date().toISOString(),
        })

    } catch (error) {
        console.error("Modification API error:", error)
        return NextResponse.json(
            {
                message: "I'm having trouble modifying your website right now. Please try again.",
                error: error instanceof Error ? error.message : "Unknown error",
                timestamp: new Date().toISOString(),
            },
            { status: 500 }
        )
    }
}