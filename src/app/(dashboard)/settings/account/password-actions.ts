"use server";

import { passwordSchema } from "./password-schema";
import { createClient } from "@/lib/supabase/server";

export type PasswordFormState = {
  errors?: {
    currentPassword?: string[];
    newPassword?: string[];
    confirmPassword?: string[];
  };
  message?: string;
  success?: boolean;
};

export async function updatePassword(
  prevState: PasswordFormState | undefined,
  formData: FormData
): Promise<PasswordFormState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || !user.email) {
    return { message: "No autenticado", success: false };
  }

  const validatedFields = passwordSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  // Validar contraseña actual simulando un inicio de sesión
  const { error: signInError } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: validatedFields.data.currentPassword,
  });

  if (signInError) {
    return {
      message: "La contraseña actual es incorrecta.",
      success: false,
    };
  }

  // Actualizar la contraseña
  const { error: updateError } = await supabase.auth.updateUser({
    password: validatedFields.data.newPassword,
  });

  if (updateError) {
    console.error("Error al actualizar la contraseña:", updateError);
    return {
      message: "Ocurrió un error al intentar actualizar la contraseña.",
      success: false,
    };
  }

  return {
    message: "Contraseña actualizada correctamente.",
    success: true,
  };
}
