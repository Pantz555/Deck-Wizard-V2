"use server"

import type { z } from "zod"
import { LoginSchema, SignupSchema } from "@/lib/schemas"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

export async function signup(values: z.infer<typeof SignupSchema>) {
  try {
    const supabase = await createClient()
    const validatedFields = SignupSchema.safeParse(values)

    if (!validatedFields.success) {
      return { error: "Invalid fields!" }
    }

    const { email, password, businessName, businessType } = validatedFields.data

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          business_name: businessName,
          business_type: businessType,
        },
      },
    })

    if (error) {
      return { error: error.message }
    }

    // If user is immediately confirmed (no email verification required)
    if (data.user && data.user.email_confirmed_at) {
      revalidatePath("/", "layout")
      return {
        success: "Account created successfully!",
        user: {
          id: data.user.id,
          email: data.user.email,
          user_metadata: data.user.user_metadata,
        },
      }
    }

    // If email verification is required
    if (data.user && !data.user.email_confirmed_at) {
      return { success: "Confirmation link sent! Please check your email." }
    }

    return { success: "Account created successfully!" }
  } catch (error) {
    // Check if the error is a Next.js redirect (which is expected)
    if (error && typeof error === "object" && "digest" in error) {
      const digest = (error as any).digest
      if (typeof digest === "string" && digest.startsWith("NEXT_REDIRECT")) {
        // This is a Next.js redirect, re-throw it
        throw error
      }
    }

    console.error("Signup error:", error)
    return { error: "An unexpected error occurred. Please try again." }
  }
}

export async function login(values: z.infer<typeof LoginSchema>) {
  try {
    const supabase = await createClient()
    const validatedFields = LoginSchema.safeParse(values)

    if (!validatedFields.success) {
      return { error: "Invalid fields!" }
    }

    const { email, password } = validatedFields.data

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      return { error: "Invalid credentials. Please try again." }
    }

    if (data.user && data.session) {
      // Revalidate the layout to update the auth state
      revalidatePath("/", "layout")

      // Return success with user data for client-side handling
      return {
        success: true,
        user: {
          id: data.user.id,
          email: data.user.email,
          user_metadata: data.user.user_metadata,
        },
      }
    }

    return { error: "Login failed. Please try again." }
  } catch (error) {
    console.error("Login error:", error)
    return { error: "An unexpected error occurred. Please try again." }
  }
}

export async function logout() {
  try {
    const supabase = await createClient()
    const { error } = await supabase.auth.signOut()

    if (error) {
      console.error("Logout error:", error)
    }

    revalidatePath("/", "layout")
    redirect("/marketing")
  } catch (error) {
    // Check if the error is a Next.js redirect (which is expected)
    if (error && typeof error === "object" && "digest" in error) {
      const digest = (error as any).digest
      if (typeof digest === "string" && digest.startsWith("NEXT_REDIRECT")) {
        // This is a Next.js redirect, re-throw it
        throw error
      }
    }

    console.error("Logout error:", error)
    redirect("/marketing")
  }
}
