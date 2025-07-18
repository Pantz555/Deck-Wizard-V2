"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Quote } from "lucide-react"

interface TestimonialsSectionProps {
  testimonials: Array<{
    name: string
    role: string
    content: string
    rating: number
  }>
  theme: {
    primaryColor: string
    secondaryColor: string
    font: string
  }
  primaryGradient: string
}

export function TestimonialsSection({ testimonials, theme, primaryGradient }: TestimonialsSectionProps) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 px-4 py-2">
              Testimonials
            </Badge>
            <h2
              className={`text-3xl md:text-4xl font-bold mb-6 ${
                theme.font === "modern" ? "font-sans" : theme.font === "classic" ? "font-serif" : "font-mono"
              }`}
            >
              <span className={`bg-gradient-to-r ${primaryGradient} bg-clip-text text-transparent`}>
                What Our Clients Say
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white relative overflow-hidden"
              >
                {/* Quote Icon */}
                <div
                  className={`absolute top-4 right-4 w-8 h-8 bg-gradient-to-r ${primaryGradient} rounded-full flex items-center justify-center opacity-20`}
                >
                  <Quote className="w-4 h-4 text-white" />
                </div>

                <CardContent className="p-8">
                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  {/* Testimonial Content */}
                  <blockquote className="text-gray-700 mb-6 leading-relaxed italic">"{testimonial.content}"</blockquote>

                  {/* Author Info */}
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 bg-gradient-to-r ${primaryGradient} rounded-full flex items-center justify-center text-white font-bold text-lg`}
                    >
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 text-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div
                  className={`text-3xl font-bold bg-gradient-to-r ${primaryGradient} bg-clip-text text-transparent mb-2`}
                >
                  4.9/5
                </div>
                <div className="text-gray-600">Average Rating</div>
              </div>
              <div className="text-center">
                <div
                  className={`text-3xl font-bold bg-gradient-to-r ${primaryGradient} bg-clip-text text-transparent mb-2`}
                >
                  500+
                </div>
                <div className="text-gray-600">Happy Clients</div>
              </div>
              <div className="text-center">
                <div
                  className={`text-3xl font-bold bg-gradient-to-r ${primaryGradient} bg-clip-text text-transparent mb-2`}
                >
                  98%
                </div>
                <div className="text-gray-600">Satisfaction Rate</div>
              </div>
              <div className="text-center">
                <div
                  className={`text-3xl font-bold bg-gradient-to-r ${primaryGradient} bg-clip-text text-transparent mb-2`}
                >
                  24/7
                </div>
                <div className="text-gray-600">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
