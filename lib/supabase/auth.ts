import { supabase } from "./client"
import { AuthResponse, SignupFormData } from "@/lib/types/auth"

export async function signup(formData: SignupFormData): Promise<AuthResponse> {
    try {
        const { data, error } = await supabase.auth.signUp({
            email: formData.email,
            password: formData.password,
            options: {
                data: { full_name: formData.name },
            },
        })

        if (error) {
            return { message: error.message, type: "error" }
        }

        return {
            message: "Account created successfully! Check your email to confirm.",
            type: "success",
        }
    } catch (err) {
        return { message: "An unexpected error occurred. Please try again.", type: "error" }
    }
}

export async function login(email: string, password: string): Promise<AuthResponse> {
    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        })

        if (error) {
            return { message: error.message, type: "error" }
        }

        return {
            message: "Login successful! Redirecting...",
            type: "success",
        }
    } catch (err) {
        return { message: "An unexpected error occurred. Please try again.", type: "error" }
    }
}

export async function logout(): Promise<void> {
    try {
        await supabase.auth.signOut()

        window.location.href = "/marketing"
    } catch (err) {
        window.location.href = "/marketing"
    }
}