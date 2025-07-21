"use server";
import { supabase } from "@/lib/supabase/client";

export async function createProject({ name, prompt, code, fileTree, user_id }: { name: string, prompt: string, code: any, fileTree: any, user_id: string }) {
    const { data, error } = await supabase
        .from("projects")
        .insert([
            {
                name,
                user_id,
                initial_prompt: prompt,
                code,      // stores fileMap
                file_tree: fileTree, // stores fileTree if you want
            },
        ])
        .select("id")
        .single();

    if (error) throw error;
    return data.id;
}

export async function getProject(projectId: string) {
    const { data, error } = await supabase
        .from("projects")
        .select("code, file_tree, name, initial_prompt")
        .eq("id", projectId)
        .single();

    if (error) {
        console.error("Error fetching project:", error);
        throw error;
    }

    return data;
}

export async function updateProject(projectId: string, updates: {
    code?: any,
    file_tree?: any,
    name?: string
}) {
    const { data, error } = await supabase
        .from("projects")
        .update({
            ...updates,
            updated_at: new Date().toISOString(), // Track when it was last updated
        })
        .eq("id", projectId)
        .select()
        .single();

    if (error) {
        console.error("Error updating project:", error);
        throw error;
    }

    return data;
}