"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Coffee,
  Camera,
  Utensils,
  Palette,
  Code,
  Heart,
  Zap,
  Shield,
  Users,
  Award,
  Star,
  Briefcase,
} from "lucide-react"

interface ServicesSectionV3Props {
  services: Array<{
    name: string
    description: string
    icon: string
  }>
  theme: {
    primaryColor: string
    secondaryColor: string
    font: string
  }
  primaryGradient: string
}

export function ServicesSectionV3({ services, theme, primaryGradient }: ServicesSectionV3Props) {
  const iconMap = {
    coffee: Coffee,
    camera: Camera,
    utensils: Utensils,
    palette: Palette,
    code: Code,
    heart: Heart,
    zap: Zap,
    shield: Shield,
    users: Users,
    award: Award,
    star: Star,
    briefcase: Briefcase,
  }

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 px-4 py-2">
              Our Services
            </Badge>
            <h2
              className={`text-3xl md:text-4xl font-bold mb-6 ${
                theme.font === "modern" ? "font-sans" : theme.font === "classic" ? "font-serif" : "font-mono"
              }`}
            >
              <span className={`bg-gradient-to-r ${primaryGradient} bg-clip-text text-transparent`}>What We Offer</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our comprehensive range of services designed to meet your needs
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon as keyof typeof iconMap] || Star
              return (
                <Card
                  key={index}
                  className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group bg-white"
                >
                  <CardHeader className="text-center pb-4">
                    <div
                      className={`w-16 h-16 bg-gradient-to-r ${primaryGradient} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900">{service.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                    <Button
                      variant="outline"
                      className={`w-full border-2 hover:bg-gradient-to-r hover:${primaryGradient} hover:text-white hover:border-transparent transition-all duration-300`}
                    >
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <div className={`bg-gradient-to-r ${primaryGradient} rounded-2xl p-8 md:p-12 text-white`}>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Get Started?</h3>
              <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                Contact us today to discuss your project and see how we can help you achieve your goals.
              </p>
              <Button
                size="lg"
                variant="secondary"
                className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
              >
                Get Free Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
