import { streamText } from "ai"
import { xai } from "@ai-sdk/xai"
import type { NextRequest } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const { businessDescription, industry, targetAudience, goals, businessName } = await req.json()

    const prompt = `You are a professional web designer and copywriter. Generate a complete website structure for a business with the following details:

Business Name: ${businessName}
Business Description: ${businessDescription}
Industry: ${industry}
Target Audience: ${targetAudience}
Goals: ${goals.join(", ")}

Please generate a JSON response with the following structure:
{
  "hero": {
    "headline": "Compelling main headline",
    "subheadline": "Supporting description",
    "ctaText": "Call to action button text",
    "backgroundImage": "Description for hero image"
  },
  "about": {
    "title": "About section title",
    "content": "About section content (2-3 sentences)",
    "highlights": ["Key point 1", "Key point 2", "Key point 3"]
  },
  "services": [
    {
      "title": "Service 1",
      "description": "Service description",
      "icon": "Relevant emoji",
      "features": ["Feature 1", "Feature 2"]
    },
    {
      "title": "Service 2", 
      "description": "Service description",
      "icon": "Relevant emoji",
      "features": ["Feature 1", "Feature 2"]
    },
    {
      "title": "Service 3",
      "description": "Service description", 
      "icon": "Relevant emoji",
      "features": ["Feature 1", "Feature 2"]
    }
  ],
  "testimonials": [
    {
      "name": "Customer Name",
      "role": "Customer Title/Company",
      "content": "Testimonial content",
      "rating": 5
    },
    {
      "name": "Customer Name",
      "role": "Customer Title/Company", 
      "content": "Testimonial content",
      "rating": 5
    }
  ],
  "contact": {
    "title": "Contact section title",
    "description": "Contact description",
    "phone": "Sample phone number",
    "email": "Sample email",
    "address": "Sample address"
  },
  "colorScheme": {
    "primary": "Hex color code",
    "secondary": "Hex color code",
    "accent": "Hex color code"
  },
  "seo": {
    "title": "SEO page title",
    "description": "SEO meta description",
    "keywords": ["keyword1", "keyword2", "keyword3"]
  }
}

Make sure the content is professional, engaging, and tailored specifically to the ${industry} industry. Use industry-appropriate language and highlight benefits that matter to ${targetAudience}.`

    const result = await streamText({
      model: xai("grok-3"),
      prompt,
      temperature: 0.7,
      maxTokens: 2000,
    })

    // Convert stream to complete text
    let fullResponse = ""
    for await (const chunk of result.textStream) {
      fullResponse += chunk
    }

    // Try to parse JSON from the response
    let websiteData
    try {
      // Extract JSON from the response (in case there's extra text)
      const jsonMatch = fullResponse.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        websiteData = JSON.parse(jsonMatch[0])
      } else {
        throw new Error("No JSON found in response")
      }
    } catch (parseError) {
      console.error("Error parsing AI response:", parseError)
      // Fallback structure if parsing fails
      websiteData = {
        hero: {
          headline: businessName || "Your Business",
          subheadline: businessDescription || "Professional service you can trust",
          ctaText: "Get Started",
          backgroundImage: "Professional business environment",
        },
        about: {
          title: "About Us",
          content: `We are a ${industry.toLowerCase()} business dedicated to providing exceptional service to our clients.`,
          highlights: ["Professional Service", "Trusted by Many", "Quality Results"],
        },
        services: [
          {
            title: "Primary Service",
            description: "Our main service offering",
            icon: "🎯",
            features: ["High Quality", "Fast Delivery"],
          },
          {
            title: "Secondary Service",
            description: "Additional service we provide",
            icon: "⚡",
            features: ["Reliable", "Affordable"],
          },
          {
            title: "Premium Service",
            description: "Our premium offering",
            icon: "💎",
            features: ["Premium Quality", "Personalized"],
          },
        ],
        testimonials: [
          {
            name: "John Smith",
            role: "Satisfied Customer",
            content: "Excellent service and professional results!",
            rating: 5,
          },
          {
            name: "Sarah Johnson",
            role: "Business Owner",
            content: "Highly recommend their services!",
            rating: 5,
          },
        ],
        contact: {
          title: "Get In Touch",
          description: "Ready to get started? Contact us today!",
          phone: "(555) 123-4567",
          email: "info@yourbusiness.com",
          address: "123 Business St, City, State 12345",
        },
        colorScheme: {
          primary: "#6366f1",
          secondary: "#8b5cf6",
          accent: "#ec4899",
        },
        seo: {
          title: `${businessName} - Professional ${industry} Services`,
          description: `${businessDescription} Contact us today for quality ${industry.toLowerCase()} services.`,
          keywords: [industry.toLowerCase(), "professional", "service"],
        },
      }
    }

    return Response.json(websiteData)
  } catch (error) {
    console.error("Error generating website:", error)
    return Response.json({ error: "Failed to generate website" }, { status: 500 })
  }
}
