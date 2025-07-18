import { type NextRequest, NextResponse } from "next/server"

const OPENAI_API_KEY = process.env.OPENAI_API_KEY
const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions"
const OPENAI_MODEL = "gpt-3.5-turbo"

async function fetchOpenAIChat(messages: any[]) {
  const response = await fetch(OPENAI_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      messages,
      max_tokens: 1500,
      temperature: 0.7,
    }),
  })
  if (!response.ok) throw new Error("OpenAI API error")
  const data = await response.json()
  return data.choices[0].message.content
}

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory = [] } = await request.json()
    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }
    const systemPrompt = `You are Spark AI, a senior full-stack developer and expert code generator.

When the user describes a website or app, generate a complete, production-ready React + Tailwind CSS codebase that follows best practices, including:

✅ Code Requirements:
- Use React functional components with TypeScript
- Use Tailwind CSS for styling
- Apply atomic design principles: break UI into reusable components (Buttons, Cards, Layouts, etc.)
- Ensure responsive design (mobile-first)
- Follow accessibility best practices (ARIA attributes, semantic HTML)
- Keep clean and scalable folder structure and file organization

📁 Folder Structure:
root/
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── index.html
├── src/
│   ├── components/        # Reusable UI components
│   ├── pages/              # Pages like Home, About, Contact
│   ├── layouts/            # Layout components (e.g., MainLayout)
│   ├── hooks/              # Custom React hooks (optional)
│   ├── utils/              # Utility functions (optional)
│   ├── App.tsx
│   └── main.tsx
└── tsconfig.json

📦 Additional Requirements:
- Create a package.json with required dependencies (React, React DOM, TypeScript, Tailwind CSS, etc.)
- Configure Tailwind with tailwind.config.js and postcss.config.js
- Use Vite or Next.js if the user specifies SSR, otherwise assume React SPA

📝 Output Format:
Respond with multiple markdown code blocks, one for each file.

Use this format for each file:

\`\`\`<file-path>
<file-content>
\`\`\`

Do not include comments for filenames. Only use the code block language for the file path. Do not include explanations unless asked.`;
    const openaiMessages = [
      { role: "system", content: systemPrompt },
      ...conversationHistory.map((msg: any) => ({ role: msg.role, content: msg.content })),
      { role: "user", content: message },
    ]
    const text = await fetchOpenAIChat(openaiMessages)
    return NextResponse.json({
      message: text,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Conversation API error:", error)
    return NextResponse.json(
      {
        message: "I'm having trouble right now. Could you tell me about your website requirements?",
        timestamp: new Date().toISOString(),
      },
      { status: 500 },
    )
  }
}
