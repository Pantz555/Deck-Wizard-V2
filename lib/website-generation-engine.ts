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

export interface WebsiteSection {
  id: string
  type: 'hero' | 'about' | 'services' | 'portfolio' | 'testimonials' | 'contact' | 'menu' | 'gallery'
  title: string
  content: Record<string, any>
  visible: boolean
  order: number
}

export interface GeneratedWebsite {
  id: string
  businessProfile: BusinessProfile
  theme: {
    primaryColor: string
    secondaryColor: string
    accentColor: string
    fontFamily: string
    style: string
  }
  sections: WebsiteSection[]
  metadata: {
    title: string
    description: string
    keywords: string[]
    createdAt: Date
    updatedAt: Date
  }
  html: string
  css: string
}

export class WebsiteGenerationEngine {
  private businessTypeTemplates = {
    coffee_shop: {
      theme: {
        primaryColor: '#8B4513',
        secondaryColor: '#D2691E',
        accentColor: '#F4A460',
        fontFamily: 'Inter, sans-serif',
        style: 'warm'
      },
      sections: ['hero', 'about', 'menu', 'contact'],
      content: {
        hero: {
          headline: 'Welcome to {businessName}',
          subheadline: 'Your neighborhood coffee destination',
          ctaText: 'Visit Us Today'
        },
        about: {
          title: 'Our Story',
          description: 'We\'re passionate about serving exceptional coffee in a warm, welcoming environment.'
        },
        menu: {
          title: 'Our Menu',
          categories: ['Coffee', 'Espresso Drinks', 'Pastries', 'Light Meals']
        }
      }
    },
    restaurant: {
      theme: {
        primaryColor: '#DC143C',
        secondaryColor: '#FF6347',
        accentColor: '#FFD700',
        fontFamily: 'Playfair Display, serif',
        style: 'elegant'
      },
      sections: ['hero', 'about', 'menu', 'gallery', 'contact'],
      content: {
        hero: {
          headline: 'Welcome to {businessName}',
          subheadline: 'An unforgettable dining experience',
          ctaText: 'Make a Reservation'
        },
        about: {
          title: 'Our Cuisine',
          description: 'We create memorable dining experiences with fresh, locally-sourced ingredients.'
        },
        menu: {
          title: 'Our Menu',
          categories: ['Appetizers', 'Main Courses', 'Desserts', 'Beverages']
        }
      }
    },
    design: {
      theme: {
        primaryColor: '#8B5CF6',
        secondaryColor: '#EC4899',
        accentColor: '#06B6D4',
        fontFamily: 'Inter, sans-serif',
        style: 'modern'
      },
      sections: ['hero', 'about', 'services', 'portfolio', 'contact'],
      content: {
        hero: {
          headline: '{businessName}',
          subheadline: 'Creative design solutions that make an impact',
          ctaText: 'View My Work'
        },
        about: {
          title: 'About Me',
          description: 'I help businesses create compelling visual identities that connect with their audience.'
        },
        services: {
          title: 'Services',
          items: ['Brand Identity', 'Web Design', 'Print Design', 'Creative Consulting']
        }
      }
    },
    bakery: {
      theme: {
        primaryColor: '#DEB887',
        secondaryColor: '#F5DEB3',
        accentColor: '#CD853F',
        fontFamily: 'Merriweather, serif',
        style: 'artisan'
      },
      sections: ['hero', 'about', 'menu', 'gallery', 'contact'],
      content: {
        hero: {
          headline: '{businessName}',
          subheadline: 'Fresh baked goods made with love',
          ctaText: 'Order Now'
        },
        about: {
          title: 'Our Craft',
          description: 'We bake fresh, artisanal goods daily using traditional methods and quality ingredients.'
        },
        menu: {
          title: 'Fresh Daily',
          categories: ['Breads', 'Pastries', 'Cakes', 'Seasonal Specials']
        }
      }
    },
    consulting: {
      theme: {
        primaryColor: '#2563EB',
        secondaryColor: '#1E40AF',
        accentColor: '#3B82F6',
        fontFamily: 'Inter, sans-serif',
        style: 'professional'
      },
      sections: ['hero', 'about', 'services', 'testimonials', 'contact'],
      content: {
        hero: {
          headline: '{businessName}',
          subheadline: 'Strategic consulting for business growth',
          ctaText: 'Schedule Consultation'
        },
        about: {
          title: 'Expertise',
          description: 'I help businesses optimize operations and achieve sustainable growth through strategic planning.'
        },
        services: {
          title: 'Services',
          items: ['Business Strategy', 'Process Optimization', 'Growth Planning', 'Performance Analysis']
        }
      }
    },
    fitness: {
      theme: {
        primaryColor: '#059669',
        secondaryColor: '#10B981',
        accentColor: '#34D399',
        fontFamily: 'Inter, sans-serif',
        style: 'energetic'
      },
      sections: ['hero', 'about', 'services', 'testimonials', 'contact'],
      content: {
        hero: {
          headline: '{businessName}',
          subheadline: 'Transform your health and fitness',
          ctaText: 'Start Your Journey'
        },
        about: {
          title: 'Your Fitness Partner',
          description: 'I help people achieve their fitness goals through personalized training and nutrition guidance.'
        },
        services: {
          title: 'Programs',
          items: ['Personal Training', 'Group Classes', 'Nutrition Coaching', 'Wellness Programs']
        }
      }
    }
  }

  generateWebsite(businessProfile: BusinessProfile): GeneratedWebsite {
    const template = this.getTemplate(businessProfile.type || 'default')
    const sections = this.generateSections(businessProfile, template)
    const { html, css } = this.generateCode(businessProfile, template, sections)

    return {
      id: `website_${Date.now()}`,
      businessProfile,
      theme: template.theme,
      sections,
      metadata: {
        title: businessProfile.name || 'My Business',
        description: businessProfile.description || 'Professional business website',
        keywords: this.generateKeywords(businessProfile),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      html,
      css
    }
  }

  private getTemplate(businessType: string) {
    return this.businessTypeTemplates[businessType as keyof typeof this.businessTypeTemplates] || 
           this.businessTypeTemplates.design
  }

  private generateSections(businessProfile: BusinessProfile, template: any): WebsiteSection[] {
    const sections: WebsiteSection[] = []

    template.sections.forEach((sectionType: string, index: number) => {
      const sectionContent = this.generateSectionContent(sectionType, businessProfile, template)
      
      sections.push({
        id: `${sectionType}_${Date.now()}_${index}`,
        type: sectionType as WebsiteSection['type'],
        title: sectionContent.title,
        content: sectionContent,
        visible: true,
        order: index
      })
    })

    return sections
  }

  private generateSectionContent(sectionType: string, businessProfile: BusinessProfile, template: any) {
    const templateContent = template.content[sectionType] || {}
    const businessName = businessProfile.name || 'Your Business'

    switch (sectionType) {
      case 'hero':
        return {
          title: 'Hero Section',
          headline: templateContent.headline?.replace('{businessName}', businessName) || businessName,
          subheadline: templateContent.subheadline || businessProfile.description || 'Professional service you can trust',
          ctaText: templateContent.ctaText || 'Get Started',
          backgroundImage: this.getBusinessImage(businessProfile.type)
        }

      case 'about':
        return {
          title: templateContent.title || 'About Us',
          description: businessProfile.description || templateContent.description || 'Learn more about our story and mission.',
          highlights: this.generateHighlights(businessProfile)
        }

      case 'services':
        return {
          title: templateContent.title || 'Services',
          items: templateContent.items || this.generateServices(businessProfile),
          description: 'Professional services tailored to your needs'
        }

      case 'menu':
        return {
          title: templateContent.title || 'Menu',
          categories: templateContent.categories || ['Featured Items', 'Specialties', 'Popular Choices'],
          description: 'Discover our carefully crafted offerings'
        }

      case 'portfolio':
        return {
          title: 'Portfolio',
          projects: this.generatePortfolioItems(businessProfile),
          description: 'Recent work and projects'
        }

      case 'testimonials':
        return {
          title: 'What Our Clients Say',
          testimonials: this.generateTestimonials(businessProfile),
          description: 'Hear from satisfied customers'
        }

      case 'contact':
        return {
          title: 'Contact Us',
          email: 'contact@business.com',
          phone: '(555) 123-4567',
          address: businessProfile.location || '123 Business St, City, State 12345',
          hours: this.generateBusinessHours(businessProfile.type),
          description: 'Get in touch with us today'
        }

      case 'gallery':
        return {
          title: 'Gallery',
          images: this.generateGalleryImages(businessProfile.type),
          description: 'See our work and atmosphere'
        }

      default:
        return {
          title: 'Section',
          description: 'Content coming soon'
        }
    }
  }

  private generateHighlights(businessProfile: BusinessProfile) {
    const highlights = []
    
    if (businessProfile.goals?.includes('quality')) {
      highlights.push({ title: 'Quality Focus', description: 'Committed to excellence in everything we do' })
    }
    if (businessProfile.goals?.includes('customer_service')) {
      highlights.push({ title: 'Customer First', description: 'Your satisfaction is our top priority' })
    }
    if (businessProfile.location) {
      highlights.push({ title: 'Local Expertise', description: `Proudly serving ${businessProfile.location}` })
    }

    return highlights.length > 0 ? highlights : [
      { title: 'Professional Service', description: 'Dedicated to meeting your needs' },
      { title: 'Experienced Team', description: 'Years of expertise you can trust' },
      { title: 'Customer Focused', description: 'Your success is our priority' }
    ]
  }

  private generateServices(businessProfile: BusinessProfile) {
    const serviceMap: Record<string, string[]> = {
      coffee_shop: ['Specialty Coffee', 'Fresh Pastries', 'Catering Services', 'Private Events'],
      restaurant: ['Fine Dining', 'Private Events', 'Catering', 'Wine Selection'],
      design: ['Brand Identity', 'Web Design', 'Print Design', 'Creative Consulting'],
      bakery: ['Fresh Breads', 'Custom Cakes', 'Pastries', 'Special Orders'],
      consulting: ['Business Strategy', 'Process Improvement', 'Growth Planning', 'Performance Analysis'],
      fitness: ['Personal Training', 'Group Classes', 'Nutrition Coaching', 'Wellness Programs']
    }

    return serviceMap[businessProfile.type || 'default'] || ['Professional Services', 'Expert Consultation', 'Custom Solutions']
  }

  private generatePortfolioItems(businessProfile: BusinessProfile) {
    return [
      { title: 'Featured Project 1', description: 'Professional work showcase', image: '/placeholder.svg?height=300&width=400&text=Project+1' },
      { title: 'Featured Project 2', description: 'Creative solution delivery', image: '/placeholder.svg?height=300&width=400&text=Project+2' },
      { title: 'Featured Project 3', description: 'Successful client outcome', image: '/placeholder.svg?height=300&width=400&text=Project+3' }
    ]
  }

  private generateTestimonials(businessProfile: BusinessProfile) {
    return [
      { name: 'Sarah Johnson', role: 'Happy Customer', content: 'Exceptional service and quality. Highly recommended!', rating: 5 },
      { name: 'Mike Chen', role: 'Regular Client', content: 'Professional, reliable, and always exceeds expectations.', rating: 5 },
      { name: 'Emily Davis', role: 'Satisfied Customer', content: 'Outstanding experience from start to finish.', rating: 5 }
    ]
  }

  private generateBusinessHours(businessType?: string) {
    const hourMap: Record<string, string> = {
      coffee_shop: 'Mon-Fri: 6:00 AM - 8:00 PM, Sat-Sun: 7:00 AM - 9:00 PM',
      restaurant: 'Mon-Thu: 11:00 AM - 10:00 PM, Fri-Sat: 11:00 AM - 11:00 PM, Sun: 10:00 AM - 9:00 PM',
      bakery: 'Mon-Sat: 6:00 AM - 6:00 PM, Sun: 7:00 AM - 4:00 PM',
      fitness: 'Mon-Fri: 5:00 AM - 10:00 PM, Sat-Sun: 6:00 AM - 8:00 PM'
    }

    return hourMap[businessType || 'default'] || 'Mon-Fri: 9:00 AM - 5:00 PM'
  }

  private generateGalleryImages(businessType?: string) {
    const imageCount = 6
    const images = []
    
    for (let i = 1; i <= imageCount; i++) {
      images.push({
        src: `/placeholder.svg?height=300&width=400&text=${businessType || 'business'}+${i}`,
        alt: `Gallery image ${i}`,
        caption: `Professional ${businessType || 'business'} showcase`
      })
    }

    return images
  }

  private getBusinessImage(businessType?: string) {
    return `/placeholder.svg?height=600&width=1200&text=${businessType || 'business'}+hero`
  }

  private generateKeywords(businessProfile: BusinessProfile): string[] {
    const keywords = [businessProfile.name || 'business']
    
    if (businessProfile.type) {
      keywords.push(businessProfile.type.replace('_', ' '))
    }
    if (businessProfile.location) {
      keywords.push(businessProfile.location)
    }
    if (businessProfile.industry) {
      keywords.push(businessProfile.industry)
    }

    return keywords
  }

  private generateCode(businessProfile: BusinessProfile, template: any, sections: WebsiteSection[]): { html: string, css: string } {
    const html = this.generateHTML(businessProfile, sections)
    const css = this.generateCSS(template.theme)
    
    return { html, css }
  }

  private generateHTML(businessProfile: BusinessProfile, sections: WebsiteSection[]): string {
    const sectionsHTML = sections.map(section => this.generateSectionHTML(section)).join('\n')
    
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${businessProfile.name || 'My Business'}</title>
    <meta name="description" content="${businessProfile.description || 'Professional business website'}">
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header class="header">
        <nav class="nav">
            <div class="nav-brand">${businessProfile.name || 'Business'}</div>
            <ul class="nav-menu">
                ${sections.map(section => `<li><a href="#${section.type}">${section.title}</a></li>`).join('')}
            </ul>
        </nav>
    </header>
    
    <main>
        ${sectionsHTML}
    </main>
    
    <footer class="footer">
        <p>&copy; 2024 ${businessProfile.name || 'Your Business'}. All rights reserved.</p>
    </footer>
</body>
</html>`
  }

  private generateSectionHTML(section: WebsiteSection): string {
    switch (section.type) {
      case 'hero':
        return `<section id="hero" class="hero">
            <div class="hero-content">
                <h1 class="hero-headline">${section.content.headline}</h1>
                <p class="hero-subheadline">${section.content.subheadline}</p>
                <button class="hero-cta">${section.content.ctaText}</button>
            </div>
        </section>`

      case 'about':
        return `<section id="about" class="about">
            <div class="container">
                <h2>${section.content.title}</h2>
                <p>${section.content.description}</p>
                <div class="highlights">
                    ${section.content.highlights?.map((highlight: any) => 
                        `<div class="highlight">
                            <h3>${highlight.title}</h3>
                            <p>${highlight.description}</p>
                        </div>`
                    ).join('') || ''}
                </div>
            </div>
        </section>`

      case 'services':
        return `<section id="services" class="services">
            <div class="container">
                <h2>${section.content.title}</h2>
                <p>${section.content.description}</p>
                <div class="services-grid">
                    ${section.content.items?.map((item: string) => 
                        `<div class="service-item">
                            <h3>${item}</h3>
                            <p>Professional ${item.toLowerCase()} services</p>
                        </div>`
                    ).join('') || ''}
                </div>
            </div>
        </section>`

      case 'contact':
        return `<section id="contact" class="contact">
            <div class="container">
                <h2>${section.content.title}</h2>
                <div class="contact-info">
                    <div class="contact-item">
                        <strong>Email:</strong> ${section.content.email}
                    </div>
                    <div class="contact-item">
                        <strong>Phone:</strong> ${section.content.phone}
                    </div>
                    <div class="contact-item">
                        <strong>Address:</strong> ${section.content.address}
                    </div>
                    <div class="contact-item">
                        <strong>Hours:</strong> ${section.content.hours}
                    </div>
                </div>
            </div>
        </section>`

      default:
        return `<section id="${section.type}" class="${section.type}">
            <div class="container">
                <h2>${section.title}</h2>
                <p>${section.content.description || 'Content coming soon'}</p>
            </div>
        </section>`
    }
  }

  private generateCSS(theme: any): string {
    return `/* Reset and Base Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: ${theme.fontFamily};
    line-height: 1.6;
    color: #333;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

/* Header */
.header {
    background: white;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    position: fixed;
    top: 0;
    width: 100%;
    z-index: 1000;
}

.nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
}

.nav-brand {
    font-size: 1.5rem;
    font-weight: bold;
    color: ${theme.primaryColor};
}

.nav-menu {
    display: flex;
    list-style: none;
    gap: 2rem;
}

.nav-menu a {
    text-decoration: none;
    color: #333;
    font-weight: 500;
    transition: color 0.3s;
}

.nav-menu a:hover {
    color: ${theme.primaryColor};
}

/* Hero Section */
.hero {
    background: linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor});
    color: white;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding-top: 80px;
}

.hero-content {
    max-width: 800px;
    padding: 2rem;
}

.hero-headline {
    font-size: 3.5rem;
    font-weight: bold;
    margin-bottom: 1rem;
    line-height: 1.2;
}

.hero-subheadline {
    font-size: 1.25rem;
    margin-bottom: 2rem;
    opacity: 0.9;
}

.hero-cta {
    background: ${theme.accentColor};
    color: white;
    border: none;
    padding: 1rem 2rem;
    font-size: 1.1rem;
    border-radius: 50px;
    cursor: pointer;
    transition: transform 0.3s, box-shadow 0.3s;
}

.hero-cta:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
}

/* Sections */
section {
    padding: 5rem 0;
}

section:nth-child(even) {
    background: #f8f9fa;
}

h2 {
    font-size: 2.5rem;
    text-align: center;
    margin-bottom: 3rem;
    color: ${theme.primaryColor};
}

/* About Section */
.about p {
    font-size: 1.1rem;
    text-align: center;
    max-width: 800px;
    margin: 0 auto 3rem;
}

.highlights {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    margin-top: 3rem;
}

.highlight {
    text-align: center;
    padding: 2rem;
    background: white;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.highlight h3 {
    color: ${theme.primaryColor};
    margin-bottom: 1rem;
}

/* Services Section */
.services-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
}

.service-item {
    background: white;
    padding: 2rem;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    text-align: center;
    transition: transform 0.3s;
}

.service-item:hover {
    transform: translateY(-5px);
}

.service-item h3 {
    color: ${theme.primaryColor};
    margin-bottom: 1rem;
}

/* Contact Section */
.contact-info {
    max-width: 600px;
    margin: 0 auto;
}

.contact-item {
    background: white;
    padding: 1.5rem;
    margin-bottom: 1rem;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

/* Footer */
.footer {
    background: #333;
    color: white;
    text-align: center;
    padding: 2rem;
}

/* Responsive Design */
@media (max-width: 768px) {
    .hero-headline {
        font-size: 2.5rem;
    }
    
    .nav-menu {
        display: none;
    }
    
    .highlights {
        grid-template-columns: 1fr;
    }
    
    .services-grid {
        grid-template-columns: 1fr;
    }
}`
  }

  updateWebsite(website: GeneratedWebsite, businessProfile: BusinessProfile): GeneratedWebsite {
    const updatedSections = website.sections.map(section => {
      const updatedContent = this.generateSectionContent(section.type, businessProfile, this.getTemplate(businessProfile.type || 'default'))
      return {
        ...section,
        content: updatedContent
      }
    })

    const { html, css } = this.generateCode(businessProfile, this.getTemplate(businessProfile.type || 'default'), updatedSections)

    return {
      ...website,
      businessProfile,
      sections: updatedSections,
      html,
      css,
      metadata: {
        ...website.metadata,
        updatedAt: new Date()
      }
    }
  }

  regenerateSection(website: GeneratedWebsite, sectionType: string): WebsiteSection | null {
    const template = this.getTemplate(website.businessProfile.type || 'default')
    const updatedContent = this.generateSectionContent(sectionType, website.businessProfile, template)
    
    return {
      id: `${sectionType}_${Date.now()}`,
      type: sectionType as WebsiteSection['type'],
      title: updatedContent.title,
      content: updatedContent,
      visible: true,
      order: 0
    }
  }
}
