import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { xai } from "@ai-sdk/xai"

const conversationEngine = {
  async processMessage(message: string, conversationHistory: any[]) {
    const context = conversationHistory.map((msg) => `${msg.role}: ${msg.content}`).join("\n")

    const prompt = `You are Spark AI, a friendly website builder assistant. Help users create websites by gathering information about their business.

Current conversation:
${context}

User's latest message: ${message}

Guidelines:
1. Ask ONE question at a time
2. Be conversational and friendly
3. Gather: business type, target audience, unique value proposition, main goals
4. When you have enough info, ask if they're ready to build
5. Keep responses under 50 words
6. Use emojis sparingly

Respond naturally:`

    try {
      const { text } = await generateText({
        model: xai("grok-beta"),
        prompt,
        maxTokens: 150,
      })

      return {
        content: text,
        suggestions: this.generateSuggestions(message, conversationHistory),
      }
    } catch (error) {
      console.error("AI generation error:", error)
      return {
        content: "I'm having trouble connecting right now. Could you tell me about your business?",
        suggestions: ["I run a restaurant", "I'm a freelancer", "I have a retail store"],
      }
    }
  },

  generateSuggestions(message: string, history: any[]) {
    const messageCount = history.length

    if (messageCount === 0) {
      return ["I run a coffee shop", "I'm a photographer", "I have a consulting business"]
    }

    if (messageCount === 1) {
      return ["Small business owners", "Young professionals", "Local community"]
    }

    if (messageCount === 2) {
      return ["High quality products", "Excellent customer service", "Competitive prices"]
    }

    if (messageCount === 3) {
      return ["Increase sales", "Build brand awareness", "Attract new customers"]
    }

    return ["Yes, let's build it!", "I need to add more details", "Can you show me examples?"]
  },
}

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory = [] } = await request.json()

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    const response = await conversationEngine.processMessage(message, conversationHistory)

    return NextResponse.json({
      message: response.content,
      suggestions: response.suggestions,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Conversation API error:", error)
    return NextResponse.json(
      {
        message: "I'm having trouble right now. Could you tell me about your business?",
        suggestions: ["I run a restaurant", "I'm a freelancer", "I have a retail store"],
        timestamp: new Date().toISOString(),
      },
      { status: 500 },
    )
  }
}
