"use server";

import { accountSchema } from "./schema";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export type AccountFormState = {
  errors?: {
    full_name?: string[];
    email?: string[];
    document_type?: string[];
    document_number?: string[];
    phone?: string[];
    avatar_url?: string[];
  };
  message?: string;
  success?: boolean;
};

export async function updateAccount(
  prevState: AccountFormState | undefined,
  formData: FormData
): Promise<AccountFormState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { message: "No autenticado", success: false };
  }

  const validatedFields = accountSchema.safeParse({
    full_name: formData.get("full_name"),
    email: formData.get("email"),
    document_type: formData.get("document_type") || null,
    document_number: formData.get("document_number"),
    phone: formData.get("phone"),
    address: formData.get("address"),
    avatar_url: formData.get("avatar_url"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  // Update users table
  const { error: updateError } = await supabase
    .from("users")
    .update({
      full_name: validatedFields.data.full_name,
      document_type: validatedFields.data.document_type || null,
      document_number: validatedFields.data.document_number || null,
      phone: validatedFields.data.phone || null,
      address: validatedFields.data.address || null,
      avatar_url: validatedFields.data.avatar_url || null,
    })
    .eq("id", user.id);

  if (updateError) {
    console.error("Error al actualizar cuenta:", updateError);
    return {
      message: "Ocurrió un error al intentar actualizar los datos.",
      success: false,
    };
  }

  // To update the email, we need to call Supabase Auth.
  // Note: changing email might require email confirmation depending on Supabase settings.
  if (validatedFields.data.email && validatedFields.data.email !== user.email) {
    const { error: authError } = await supabase.auth.updateUser({
      email: validatedFields.data.email,
    });

    if (authError) {
      console.error("Error al actualizar el correo en auth:", authError);
      return {
        message: "Datos actualizados, pero hubo un error al cambiar el correo electrónico.",
        success: false,
      };
    }
  }

  revalidatePath("/", "layout");

  return {
    message: "Perfil actualizado correctamente.",
    success: true,
  };
}
