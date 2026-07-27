"use server";

import { tagSchema, type Tag } from "./schema";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export type TagFormState = {
  errors?: {
    name?: string[];
    color?: string[];
  };
  message?: string;
  success?: boolean;
};

// 1. OBTENER ETIQUETAS
export async function getTags(): Promise<{ data: Tag[] | null; error: string | null }> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { data: null, error: "No autenticado" };

  const { data: userData } = await supabase
    .from("users")
    .select("company_id")
    .eq("id", user.id)
    .single();

  if (!userData?.company_id) return { data: null, error: "Empresa no encontrada" };

  const { data, error } = await supabase
    .from("tags")
    .select("*")
    .eq("company_id", userData.company_id)
    .order("name");

  if (error) {
    console.error("Error al cargar etiquetas:", error);
    return { data: null, error: "No se pudieron cargar las etiquetas" };
  }

  return { data, error: null };
}

// 2. CREAR O ACTUALIZAR ETIQUETA
export async function saveTag(
  prevState: TagFormState | undefined,
  formData: FormData
): Promise<TagFormState> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { message: "No autenticado", success: false };
  }

  const { data: userData } = await supabase
    .from("users")
    .select("company_id")
    .eq("id", user.id)
    .single();

  if (!userData?.company_id) {
    return { message: "Empresa no encontrada", success: false };
  }

  const id = formData.get("id") as string | null;
  const validatedFields = tagSchema.safeParse({
    id: id || undefined,
    name: formData.get("name"),
    color: formData.get("color") || "#3b82f6",
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  // Verificar si ya existe una etiqueta con el mismo nombre en la empresa
  const { data: existingTag } = await supabase
    .from("tags")
    .select("id")
    .eq("company_id", userData.company_id)
    .ilike("name", validatedFields.data.name)
    .single();

  if (existingTag && existingTag.id !== id) {
    return {
      message: "Ya existe una etiqueta con este nombre.",
      success: false,
    };
  }

  let dbError = null;

  if (id) {
    // Actualizar
    const { error } = await supabase
      .from("tags")
      .update({
        name: validatedFields.data.name,
        color: validatedFields.data.color,
      })
      .eq("id", id)
      .eq("company_id", userData.company_id);
    dbError = error;
  } else {
    // Crear
    const { error } = await supabase
      .from("tags")
      .insert({
        company_id: userData.company_id,
        name: validatedFields.data.name,
        color: validatedFields.data.color,
      });
    dbError = error;
  }

  if (dbError) {
    console.error("Error al guardar etiqueta:", dbError);
    return {
      message: "Ocurrió un error al intentar guardar la etiqueta.",
      success: false,
    };
  }

  revalidatePath("/settings/tags");

  return {
    message: id ? "Etiqueta actualizada exitosamente." : "Etiqueta creada exitosamente.",
    success: true,
  };
}

// 3. ELIMINAR ETIQUETA
export async function deleteTag(id: string): Promise<{ success: boolean; message: string }> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { success: false, message: "No autenticado" };

  const { data: userData } = await supabase
    .from("users")
    .select("company_id")
    .eq("id", user.id)
    .single();

  if (!userData?.company_id) return { success: false, message: "Empresa no encontrada" };

  const { error } = await supabase
    .from("tags")
    .delete()
    .eq("id", id)
    .eq("company_id", userData.company_id);

  if (error) {
    console.error("Error al eliminar etiqueta:", error);
    return { success: false, message: "Error al eliminar la etiqueta. Verifica si está en uso." };
  }

  revalidatePath("/settings/tags");
  return { success: true, message: "Etiqueta eliminada correctamente." };
}
