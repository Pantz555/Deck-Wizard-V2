export const templates = [
  {
    id: 1,
    name: "Modern Business",
    description: "A sleek and professional template for corporate websites.",
    imageUrl: "/images/template-business.png",
    tags: ["Services", "Modern", "Booking"],
  },
  {
    id: 2,
    name: "Creative Portfolio",
    description: "Showcase your work with this stylish and visual portfolio.",
    imageUrl: "/images/template-portfolio.png",
    tags: ["Portfolio", "Minimalist", "Blog"],
  },
  {
    id: 3,
    name: "E-commerce Store",
    description: "A clean and user-friendly template for online stores.",
    imageUrl: "/images/template-ecommerce.png",
    tags: ["Retail", "Modern", "E-commerce"],
  },
  {
    id: 4,
    name: "Gourmet Restaurant",
    description: "An elegant template for restaurants, cafes, and bars.",
    imageUrl: "/images/template-restaurant.png",
    tags: ["Restaurant", "Classic", "Booking"],
  },
  {
    id: 5,
    name: "Digital Agency",
    description: "A bold and dynamic template for creative agencies.",
    imageUrl: "/images/template-agency.png",
    tags: ["Services", "Bold", "Portfolio"],
  },
  {
    id: 6,
    name: "Personal Blog",
    description: "A minimalist and content-focused template for writers.",
    imageUrl: "/images/template-blog.png",
    tags: ["Portfolio", "Minimalist", "Blog"],
  },
]

export type Template = (typeof templates)[0]
