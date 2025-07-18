"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Award, Users, Target } from "lucide-react"

interface AboutSectionV3Props {
  about: {
    title: string
    description: string
    highlights: Array<{
      title: string
      description: string
    }>
  }
  theme: {
    primaryColor: string
    secondaryColor: string
    font: string
  }
  primaryGradient: string
}

export function AboutSectionV3({ about, theme, primaryGradient }: AboutSectionV3Props) {
  const icons = [Award, Users, Target, CheckCircle]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2
              className={`text-3xl md:text-4xl font-bold mb-6 ${
                theme.font === "modern" ? "font-sans" : theme.font === "classic" ? "font-serif" : "font-mono"
              }`}
            >
              <span className={`bg-gradient-to-r ${primaryGradient} bg-clip-text text-transparent`}>{about.title}</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">{about.description}</p>
          </div>

          {/* Highlights Grid */}
          {about.highlights.length > 0 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {about.highlights.map((highlight, index) => {
                const IconComponent = icons[index % icons.length]
                return (
                  <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                    <CardContent className="p-8 text-center">
                      <div
                        className={`w-16 h-16 bg-gradient-to-r ${primaryGradient} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}
                      >
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-4 text-gray-900">{highlight.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{highlight.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}

          {/* Stats Section */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div
                className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${primaryGradient} bg-clip-text text-transparent mb-2`}
              >
                500+
              </div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div className="text-center">
              <div
                className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${primaryGradient} bg-clip-text text-transparent mb-2`}
              >
                5+
              </div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div
                className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${primaryGradient} bg-clip-text text-transparent mb-2`}
              >
                1000+
              </div>
              <div className="text-gray-600">Projects Done</div>
            </div>
            <div className="text-center">
              <div
                className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${primaryGradient} bg-clip-text text-transparent mb-2`}
              >
                24/7
              </div>
              <div className="text-gray-600">Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
