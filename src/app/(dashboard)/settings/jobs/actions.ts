"use server";

import { jobSchema, type JobPosition } from "./schema";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export type JobFormState = {
  errors?: Record<string, string[]>;
  message?: string;
  success?: boolean;
};

export async function getJobs(): Promise<{ data: JobPosition[] | null; error: string | null }> {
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
    .from("job_positions")
    .select("*")
    .eq("company_id", userData.company_id)
    .neq("status", "deleted")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error cargando cargos:", error);
    return { data: null, error: "No se pudieron cargar los cargos" };
  }

  return { data: data as JobPosition[], error: null };
}

export async function saveJob(
  prevState: JobFormState | undefined,
  formData: FormData
): Promise<JobFormState> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { message: "No autenticado", success: false };

  const { data: userData } = await supabase
    .from("users")
    .select("company_id")
    .eq("id", user.id)
    .single();

  if (!userData?.company_id) return { message: "Empresa no encontrada", success: false };

  const rawData = {
    id: formData.get("id") as string,
    title: formData.get("title") as string,
    description: formData.get("description") as string,
    risk_level: parseInt(formData.get("risk_level") as string, 10) || 1,
    functions_manual_url: formData.get("functions_manual_url") as string,
    induction_material_url: formData.get("induction_material_url") as string,
    status: formData.get("status") as string || "active",
  };

  const validatedFields = jobSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Por favor corrige los errores del formulario.",
      success: false,
    };
  }

  const data = validatedFields.data;
  const isEditing = !!data.id;

  const cleanUrl = (val: string | undefined | null) => (val === "" ? null : val);

  const payload = {
    company_id: userData.company_id,
    title: data.title,
    description: cleanUrl(data.description),
    risk_level: data.risk_level,
    functions_manual_url: cleanUrl(data.functions_manual_url),
    induction_material_url: cleanUrl(data.induction_material_url),
    status: data.status,
  };

  if (isEditing) {
    const { error } = await supabase
      .from("job_positions")
      .update(payload)
      .eq("id", data.id)
      .eq("company_id", userData.company_id);

    if (error) return { message: "Error actualizando el cargo: " + error.message, success: false };
  } else {
    const { error } = await supabase
      .from("job_positions")
      .insert(payload);

    if (error) return { message: "Error creando el cargo: " + error.message, success: false };
  }

  revalidatePath("/settings/jobs");
  return {
    message: isEditing ? "Cargo actualizado correctamente." : "Cargo creado correctamente.",
    success: true,
  };
}

export async function deleteJob(id: string): Promise<{ success: boolean; message: string }> {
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
    .from("job_positions")
    .delete()
    .eq("id", id)
    .eq("company_id", userData.company_id);

  if (error) {
    console.error("Error eliminando cargo:", error);
    return { success: false, message: "No se pudo eliminar el cargo. Puede que tenga empleados asignados." };
  }

  revalidatePath("/settings/jobs");
  return { success: true, message: "Cargo eliminado." };
}
