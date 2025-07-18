export interface WebsiteComponent {
  id: string
  type: "hero" | "about" | "services" | "cta"
  content: {
    [key: string]: any
  }
}

export interface WebsiteState {
  theme: {
    primaryColor: string
    font: string
  }
  components: WebsiteComponent[]
}

export const initialState: WebsiteState = {
  theme: {
    primaryColor: "spark-purple",
    font: "font-sans",
  },
  components: [],
}
