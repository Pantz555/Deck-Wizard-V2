export interface BusinessProfile {
  name?: string
  type?: string
  description?: string
  industry?: string
  targetAudience?: string
  uniqueValue?: string
  goals?: string[]
  location?: string
  size?: string
  style?: string
  features?: string[]
  completeness: number
}

export interface ConversationMessage {
  id: string
  sender: "user" | "ai"
  text: string
  timestamp: Date
  suggestions?: string[]
  businessInsights?: string[]
  questionType?: "basic" | "industry" | "audience" | "goals" | "features"
}

export class ConversationEngine {
  private businessProfile: BusinessProfile = { completeness: 0 }
  private conversationHistory: ConversationMessage[] = []
  private currentQuestionType = "basic"

  constructor() {
    this.initializeConversation()
  }

  private initializeConversation() {
    const welcomeMessage: ConversationMessage = {
      id: "welcome",
      sender: "ai",
      text: "✨ Welcome to Spark! I'm your AI assistant, and I'm absolutely thrilled to help you create an amazing website! Think of me as your digital business partner who's here to understand your vision and bring it to life.\n\nI'd love to learn about your business! Could you tell me what you do in your own words? Don't worry about being formal - just describe it like you're telling a friend! 🚀",
      timestamp: new Date(),
      suggestions: [
        "I run a coffee shop that...",
        "I'm a freelance designer who...",
        "I have a restaurant that...",
        "I provide consulting services for...",
        "I'm starting a new business...",
      ],
      questionType: "basic",
    }
    this.conversationHistory = [welcomeMessage]
  }

  public analyzeUserInput(input: string): {
    businessType: string | null
    extractedInfo: Partial<BusinessProfile>
    confidence: number
  } {
    const lowerInput = input.toLowerCase()
    let businessType: string | null = null
    let confidence = 0
    const extractedInfo: Partial<BusinessProfile> = {}

    // Business type detection with confidence scoring
    const businessPatterns = [
      { pattern: /coffee|cafe|espresso|latte|barista/i, type: "coffee_shop", confidence: 0.9 },
      { pattern: /restaurant|dining|food|cuisine|chef|menu/i, type: "restaurant", confidence: 0.8 },
      { pattern: /design|graphic|creative|brand|logo|freelance.*design/i, type: "design", confidence: 0.85 },
      { pattern: /bakery|bread|pastry|cake|baking/i, type: "bakery", confidence: 0.9 },
      { pattern: /consulting|consultant|advisor|strategy/i, type: "consulting", confidence: 0.8 },
      { pattern: /fitness|gym|trainer|workout|health/i, type: "fitness", confidence: 0.8 },
      { pattern: /photography|photographer|photos|wedding/i, type: "photography", confidence: 0.85 },
      { pattern: /law|lawyer|attorney|legal/i, type: "legal", confidence: 0.8 },
      { pattern: /real estate|realtor|property|homes/i, type: "real_estate", confidence: 0.8 },
      { pattern: /salon|beauty|hair|spa|wellness/i, type: "beauty", confidence: 0.8 },
    ]

    for (const { pattern, type, confidence: patternConfidence } of businessPatterns) {
      if (pattern.test(input)) {
        businessType = type
        confidence = patternConfidence
        extractedInfo.type = type
        break
      }
    }

    // Extract business name
    const namePatterns = [
      /(?:called|named)\s+([^,.!?]+)/i,
      /(?:my|our)\s+([^,.!?]+?)\s+(?:business|company|shop|store|restaurant|cafe)/i,
      /for\s+([^,.!?]+?)(?:\s|$)/i,
    ]

    for (const pattern of namePatterns) {
      const match = input.match(pattern)
      if (match && match[1]) {
        const name = match[1].trim()
        if (name.length > 1 && name.length < 50) {
          extractedInfo.name = name.charAt(0).toUpperCase() + name.slice(1)
          break
        }
      }
    }

    // Extract location information
    const locationPatterns = [
      /in\s+(downtown|suburb|city|town|neighborhood|area|[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i,
      /located\s+in\s+([^,.!?]+)/i,
      /based\s+in\s+([^,.!?]+)/i,
    ]

    for (const pattern of locationPatterns) {
      const match = input.match(pattern)
      if (match && match[1]) {
        extractedInfo.location = match[1].trim()
        break
      }
    }

    // Extract target audience
    if (lowerInput.includes("professional") || lowerInput.includes("business")) {
      extractedInfo.targetAudience = "professionals"
    } else if (lowerInput.includes("student") || lowerInput.includes("college")) {
      extractedInfo.targetAudience = "students"
    } else if (lowerInput.includes("family") || lowerInput.includes("families")) {
      extractedInfo.targetAudience = "families"
    } else if (lowerInput.includes("local") || lowerInput.includes("community")) {
      extractedInfo.targetAudience = "local_community"
    }

    return { businessType, extractedInfo, confidence }
  }

  public generateResponse(userInput: string): ConversationMessage {
    const analysis = this.analyzeUserInput(userInput)

    // Update business profile
    this.updateBusinessProfile(analysis.extractedInfo)

    // Generate contextual response
    const response = this.createContextualResponse(userInput, analysis)

    // Add to conversation history
    this.conversationHistory.push({
      id: Date.now().toString(),
      sender: "user",
      text: userInput,
      timestamp: new Date(),
    })

    this.conversationHistory.push(response)

    return response
  }

  private updateBusinessProfile(info: Partial<BusinessProfile>) {
    this.businessProfile = { ...this.businessProfile, ...info }
    this.calculateCompleteness()
  }

  private calculateCompleteness() {
    const fields = ["name", "type", "description", "targetAudience", "uniqueValue", "goals", "location"]
    const completed = fields.filter((field) => this.businessProfile[field as keyof BusinessProfile]).length
    this.businessProfile.completeness = (completed / fields.length) * 100
  }

  private createContextualResponse(userInput: string, analysis: any): ConversationMessage {
    const { businessType, extractedInfo, confidence } = analysis

    let responseText = ""
    let suggestions: string[] = []
    let questionType: "basic" | "industry" | "audience" | "goals" | "features" = "basic"

    if (businessType && confidence > 0.7) {
      // Business type identified - generate industry-specific response
      responseText = this.generateIndustryResponse(businessType, extractedInfo)
      suggestions = this.generateIndustrySuggestions(businessType)
      questionType = "industry"
    } else if (this.businessProfile.type && !this.businessProfile.targetAudience) {
      // Ask about target audience
      responseText = this.generateAudienceQuestion()
      suggestions = this.generateAudienceSuggestions()
      questionType = "audience"
    } else if (this.businessProfile.targetAudience && !this.businessProfile.goals) {
      // Ask about goals
      responseText = this.generateGoalsQuestion()
      suggestions = this.generateGoalsSuggestions()
      questionType = "goals"
    } else if (this.businessProfile.completeness > 60) {
      // Ready to generate website
      responseText = this.generateReadyResponse()
      suggestions = ["Yes, let's create my website!", "I need to add more details", "Show me examples first"]
      questionType = "features"
    } else {
      // General follow-up
      responseText = this.generateGeneralFollowUp(userInput)
      suggestions = this.generateGeneralSuggestions()
    }

    return {
      id: Date.now().toString(),
      sender: "ai",
      text: responseText,
      timestamp: new Date(),
      suggestions,
      questionType,
    }
  }

  private generateIndustryResponse(businessType: string, info: Partial<BusinessProfile>): string {
    const responses = {
      coffee_shop: `☕ A coffee shop! I absolutely love helping cafes create warm, inviting online presences that capture that perfect coffee shop atmosphere! ${info.name ? `"${info.name}" sounds wonderful!` : ""}\n\nWhat makes your coffee shop special? Do you roast your own beans, focus on creating a cozy atmosphere, or maybe have signature drinks that keep customers coming back?`,

      restaurant: `🍽️ A restaurant! How exciting! I love helping restaurants showcase their delicious offerings and create that perfect dining experience online! ${info.name ? `"${info.name}" has such a great ring to it!` : ""}\n\nWhat type of cuisine do you specialize in? And what's the atmosphere like - casual family dining, upscale fine dining, or something in between?`,

      design: `🎨 Freelance design - that's fantastic! Creative businesses have such unique stories to tell, and I'm excited to help you showcase your amazing work! ${info.name ? `"${info.name}" sounds very professional!` : ""}\n\nWhat type of design work do you specialize in? Brand identity, web design, print design, or maybe a mix of everything?`,

      bakery: `🥖 A bakery! Oh, I can almost smell the fresh bread through the screen! Bakeries have such a special place in communities, and I'd love to help you create a website that captures that warmth and craftsmanship!\n\nDo you specialize in artisanal breads, custom cakes, traditional pastries, or a bit of everything?`,

      consulting: `💼 Consulting services! That's wonderful - you're helping other businesses succeed, and now I get to help you succeed online! \n\nWhat type of consulting do you provide? Business strategy, marketing, operations, or perhaps something more specialized?`,

      fitness: `💪 Fitness and health - I love it! Helping people transform their lives is such meaningful work, and your website should inspire and motivate potential clients!\n\nDo you focus on personal training, group fitness classes, nutrition coaching, or maybe a holistic wellness approach?`,
    }

    return (
      responses[businessType as keyof typeof responses] ||
      `That sounds like an interesting business! I'd love to learn more about what makes it special and how we can showcase that online! 🌟`
    )
  }

  private generateIndustrySuggestions(businessType: string): string[] {
    const suggestions = {
      coffee_shop: [
        "We roast our own beans",
        "We focus on cozy atmosphere",
        "We have signature drinks",
        "We serve fresh pastries too",
      ],
      restaurant: [
        "Fine dining experience",
        "Casual family restaurant",
        "Fast-casual concept",
        "Specialty cuisine focus",
      ],
      design: ["Brand identity design", "Web design services", "Print and digital design", "Creative consulting"],
      bakery: ["Artisanal breads", "Custom cakes and desserts", "Traditional pastries", "Wedding and event cakes"],
      consulting: ["Business strategy", "Marketing consulting", "Operations improvement", "Industry expertise"],
      fitness: ["Personal training", "Group fitness classes", "Nutrition coaching", "Wellness programs"],
    }

    return (
      suggestions[businessType as keyof typeof suggestions] || [
        "Tell me more about your services",
        "What makes you unique?",
        "Who are your ideal customers?",
        "What are your main goals?",
      ]
    )
  }

  private generateAudienceQuestion(): string {
    const businessType = this.businessProfile.type
    const audienceQuestions = {
      coffee_shop:
        "Perfect! Now, who's your ideal customer? Are you thinking busy professionals grabbing their morning coffee, students looking for a study spot, or coffee enthusiasts who appreciate the craft? ☕",
      restaurant:
        "Excellent! Who do you envision dining at your restaurant? Families looking for a great meal together, couples on date nights, or perhaps business professionals for lunch meetings? 🍽️",
      design:
        "Great! Who are your ideal clients? Startups needing their first brand identity, established businesses looking for a refresh, or maybe specific industries you love working with? 🎨",
      default:
        "Wonderful! Who is your ideal customer? Understanding your target audience will help us create a website that really speaks to them! 🎯",
    }

    return audienceQuestions[businessType as keyof typeof audienceQuestions] || audienceQuestions.default
  }

  private generateAudienceSuggestions(): string[] {
    const businessType = this.businessProfile.type
    const suggestions = {
      coffee_shop: [
        "Busy professionals",
        "Students and remote workers",
        "Coffee enthusiasts",
        "Local community members",
      ],
      restaurant: ["Families with children", "Couples and date nights", "Business professionals", "Food enthusiasts"],
      design: [
        "Startups and entrepreneurs",
        "Established businesses",
        "Specific industries",
        "Non-profit organizations",
      ],
      default: ["Local customers", "Online audience", "Specific demographics", "Business clients"],
    }

    return suggestions[businessType as keyof typeof suggestions] || suggestions.default
  }

  private generateGoalsQuestion(): string {
    return `Perfect! I'm getting a great picture of your business! 🎯 Now, what are your main goals for your website? Are you looking to attract more customers, showcase your work, enable online ordering, or maybe build trust and credibility in your community?`
  }

  private generateGoalsSuggestions(): string[] {
    return [
      "Attract more customers",
      "Showcase our work/menu",
      "Enable online booking/ordering",
      "Build trust and credibility",
      "Improve our professional image",
      "Compete with larger businesses",
    ]
  }

  private generateReadyResponse(): string {
    const name = this.businessProfile.name || "your business"
    return `🎉 This is fantastic! I have a wonderful understanding of ${name} now, and I'm genuinely excited about what we can create together!\n\nBased on everything you've told me, I can already envision a stunning website that perfectly captures your unique value and connects with your ideal customers. Your website will be professional, engaging, and designed specifically for your industry and audience.\n\nShall we start creating your website? I'll generate a beautiful, customized design that brings your vision to life! ✨`
  }

  private generateGeneralFollowUp(userInput: string): string {
    const encouragingResponses = [
      "That's really interesting! I love learning about unique businesses like yours. 😊",
      "Wonderful! You're giving me such great insights into your business. 🌟",
      "Perfect! This is exactly the kind of detail that will make your website amazing! ✨",
      "Excellent! I can already see how we can highlight this on your website. 🚀",
    ]

    const randomResponse = encouragingResponses[Math.floor(Math.random() * encouragingResponses.length)]
    return `${randomResponse}\n\nTell me more about what makes your business special or what challenges you're hoping your website will help solve!`
  }

  private generateGeneralSuggestions(): string[] {
    return [
      "What makes us unique",
      "Our biggest challenges",
      "How we help customers",
      "Our competitive advantages",
      "What success looks like",
    ]
  }

  public getBusinessProfile(): BusinessProfile {
    return this.businessProfile
  }

  public getConversationHistory(): ConversationMessage[] {
    return this.conversationHistory
  }

  public getConversationProgress(): number {
    return this.businessProfile.completeness
  }
}
