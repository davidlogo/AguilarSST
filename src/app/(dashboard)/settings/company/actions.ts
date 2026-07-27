"use server";

import { companySchema } from "./schema";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export type CompanyFormState = {
  errors?: {
    nit?: string[];
    business_name?: string[];
    trade_name?: string[];
    phone?: string[];
    email?: string[];
    address?: string[];
    website?: string[];
    logo_url?: string[];
  };
  message?: string;
  success?: boolean;
};

export async function updateCompany(
  prevState: CompanyFormState | undefined,
  formData: FormData
): Promise<CompanyFormState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { message: "No autenticado", success: false };
  }

  const { data: userData, error: userError } = await supabase
    .from("users")
    .select("company_id")
    .eq("id", user.id)
    .single();

  if (userError || !userData?.company_id) {
    return { message: "No se encontró la empresa del usuario.", success: false };
  }

  const validatedFields = companySchema.safeParse({
    nit: formData.get("nit"),
    business_name: formData.get("business_name"),
    trade_name: formData.get("trade_name"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    address: formData.get("address"),
    website: formData.get("website"),
    logo_url: formData.get("logo_url"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  const { error: updateError } = await supabase
    .from("companies")
    .update({
      nit: validatedFields.data.nit,
      business_name: validatedFields.data.business_name,
      trade_name: validatedFields.data.trade_name,
      phone: validatedFields.data.phone || null,
      email: validatedFields.data.email || null,
      address: validatedFields.data.address || null,
      website: validatedFields.data.website || null,
      updated_by: user.id,
    })
    .eq("id", userData.company_id);

  if (updateError) {
    console.error("Error al actualizar empresa:", updateError);
    return {
      message: "Ocurrió un error al intentar actualizar los datos.",
      success: false,
    };
  }

  // Update or insert branding
  if (validatedFields.data.logo_url !== undefined) {
    const { error: brandingError } = await supabase
      .from("company_branding")
      .upsert(
        {
          company_id: userData.company_id,
          logo_url: validatedFields.data.logo_url || null,
        },
        { onConflict: "company_id" }
      );

    if (brandingError) {
      console.error("Error al actualizar branding:", brandingError);
    }
  }

  revalidatePath("/", "layout");

  return {
    message: "Perfil de la empresa actualizado correctamente.",
    success: true,
  };
}
