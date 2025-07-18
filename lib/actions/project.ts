"use server"

import { z } from "zod"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

const CreateProjectSchema = z.object({
  name: z.string().min(3, { message: "Project name must be at least 3 characters." }),
  template: z.string().optional(), // e.g., 'blank' or a template ID
})

export async function createProject(values: z.infer<typeof CreateProjectSchema>) {
  const supabase = createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "You must be logged in to create a project." }
  }

  const validatedFields = CreateProjectSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: "Invalid project name." }
  }

  const { name } = validatedFields.data

  // Insert the new project into the database
  const { data: newProject, error } = await supabase
    .from("projects")
    .insert({ name, user_id: user.id })
    .select()
    .single()

  if (error) {
    console.error("Error creating project:", error)
    return { error: "Failed to create project. Please try again." }
  }

  // Here you could also pre-populate components based on a template

  // Redirect to the new project's editor page
  redirect(`/editor/${newProject.id}`)
}
