export interface SignupFormData {
    name: string
    email: string
    password: string
}

export interface AuthResponse {
    message: string
    type: "success" | "error" | ""
}