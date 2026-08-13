"use server";

import { employeeSchema, type Employee } from "./schema";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export type EmployeeFormState = {
  errors?: Record<string, string[]>;
  message?: string;
  success?: boolean;
};

// 1. OBTENER EMPLEADOS
export async function getEmployees(): Promise<{ data: Employee[] | null; error: string | null }> {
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
    .from("employees")
    .select(`
      *,
      job_positions(id, title),
      employee_tags(tag_id, tags(id, name, color)),
      employee_social_security(*)
    `)
    .eq("company_id", userData.company_id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error al cargar empleados:", error);
    return { data: null, error: "No se pudieron cargar los empleados" };
  }

  // Postgres returns array of single items for 1:1, or array for 1:N
  // supabase types sometimes wrap 1:1 in an array, so we take [0] if needed
  const formattedData = data.map((emp: any) => ({
    ...emp,
    employee_social_security: Array.isArray(emp.employee_social_security) 
      ? emp.employee_social_security[0] 
      : emp.employee_social_security
  }));

  return { data: formattedData as Employee[], error: null };
}

// 2. CREAR O ACTUALIZAR EMPLEADO
export async function saveEmployee(
  prevState: EmployeeFormState | undefined,
  formData: FormData
): Promise<EmployeeFormState> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { message: "No autenticado", success: false };

  const { data: userData } = await supabase
    .from("users")
    .select("company_id")
    .eq("id", user.id)
    .single();

  if (!userData?.company_id) return { message: "Empresa no encontrada", success: false };

  // Parse fields
  const rawData: Record<string, any> = {};
  formData.forEach((value, key) => {
    if (key === "tag_ids") {
      if (!rawData[key]) rawData[key] = [];
      rawData[key].push(value);
    } else {
      rawData[key] = value;
    }
  });

  const validatedFields = employeeSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Por favor corrige los errores del formulario.",
      success: false,
    };
  }

  const data = validatedFields.data;
  const isEditing = !!data.id;

  // Verify document uniqueness in the same company
  const { data: existingDoc } = await supabase
    .from("employees")
    .select("id")
    .eq("company_id", userData.company_id)
    .eq("document_type", data.document_type)
    .eq("document_number", data.document_number)
    .single();

  if (existingDoc && existingDoc.id !== data.id) {
    return {
      message: "Ya existe un empleado con ese tipo y número de documento en la empresa.",
      success: false,
    };
  }

  // Clean empty strings to null for DB UUID fields
  const cleanId = (val: string | undefined | null) => (val === "" ? null : val);

  const employeePayload = {
    company_id: userData.company_id,
    first_name: data.first_name,
    last_name: data.last_name,
    document_type: data.document_type,
    document_number: data.document_number,
    birth_date: cleanId(data.birth_date),
    gender: cleanId(data.gender),
    blood_type: cleanId(data.blood_type),
    address: cleanId(data.address),
    email: cleanId(data.email),
    phone: cleanId(data.phone),
    emergency_contact_name: cleanId(data.emergency_contact_name),
    emergency_contact_phone: cleanId(data.emergency_contact_phone),
    hire_date: data.hire_date,
    termination_date: cleanId(data.termination_date),
    salary_type: cleanId(data.salary_type),
    contract_type: cleanId(data.contract_type),
    job_position_id: cleanId(data.job_position_id),
  };

  // Lógica de Estado Automático
  const today = new Date().toISOString().split('T')[0];
  if (employeePayload.termination_date && employeePayload.termination_date <= today) {
    (employeePayload as any).status = "Desvinculado";
  } else if (data.status) {
    (employeePayload as any).status = data.status;
  } else {
    (employeePayload as any).status = "Activo";
  }

  let employeeId = data.id;

  if (isEditing) {
    const { error: empError } = await supabase
      .from("employees")
      .update(employeePayload)
      .eq("id", employeeId)
      .eq("company_id", userData.company_id);

    if (empError) return { message: "Error actualizando el empleado: " + empError.message, success: false };
  } else {
    const { data: newEmp, error: empError } = await supabase
      .from("employees")
      .insert(employeePayload)
      .select("id")
      .single();

    if (empError) return { message: "Error creando el empleado: " + empError.message, success: false };
    employeeId = newEmp.id;
  }

  // Social Security (UPSERT-like approach)
  const ssPayload = {
    employee_id: employeeId,
    eps_id: cleanId(data.eps_id),
    arl_id: cleanId(data.arl_id),
    afp_id: cleanId(data.afp_id),
    ccf_id: cleanId(data.ccf_id),
    eps_affiliation_date: cleanId(data.eps_affiliation_date),
    arl_affiliation_date: cleanId(data.arl_affiliation_date),
    afp_affiliation_date: cleanId(data.afp_affiliation_date),
    ccf_affiliation_date: cleanId(data.ccf_affiliation_date),
  };

  const { data: existingSS } = await supabase
    .from("employee_social_security")
    .select("id")
    .eq("employee_id", employeeId)
    .single();

  if (existingSS) {
    await supabase.from("employee_social_security").update(ssPayload).eq("id", existingSS.id);
  } else {
    await supabase.from("employee_social_security").insert(ssPayload);
  }

  // Tags
  // 1. Remove all old tags for this employee
  await supabase.from("employee_tags").delete().eq("employee_id", employeeId);
  
  // 2. Insert new ones
  if (data.tag_ids && data.tag_ids.length > 0) {
    const tagsPayload = data.tag_ids.map(tag_id => ({
      employee_id: employeeId,
      tag_id
    }));
    await supabase.from("employee_tags").insert(tagsPayload);
  }

  revalidatePath("/employees");
  return {
    message: isEditing ? "Empleado actualizado correctamente." : "Empleado registrado correctamente.",
    success: true,
  };
}

// 3. ELIMINAR EMPLEADO
export async function deleteEmployee(id: string): Promise<{ success: boolean; message: string }> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { success: false, message: "No autenticado" };

  const { data: userData } = await supabase
    .from("users")
    .select("company_id")
    .eq("id", user.id)
    .single();

  if (!userData?.company_id) return { success: false, message: "Empresa no encontrada" };

  // Soft delete (o Hard delete por ahora, dejaremos hard delete para simplificar el flujo)
  // En las migraciones dice DELETE CASCADE, por lo tanto borrar el empleado borrará tags, etc.
  const { error } = await supabase
    .from("employees")
    .delete()
    .eq("id", id)
    .eq("company_id", userData.company_id);

  if (error) {
    console.error("Error eliminando empleado:", error);
    return { success: false, message: "No se pudo eliminar el empleado." };
  }

  revalidatePath("/employees");
  return { success: true, message: "Empleado eliminado." };
}

// 4. OBTENER CATÁLOGOS GLOBALES
export async function getCatalogs() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let companyId: string | null = null;
  if (user) {
    const { data: userData } = await supabase
      .from("users")
      .select("company_id")
      .eq("id", user.id)
      .single();
    companyId = userData?.company_id || null;
  }

  const [epsRes, arlRes, afpRes, ccfRes, jobsRes] = await Promise.all([
    supabase.from("eps_entities").select("id, name").eq("status", "active"),
    supabase.from("arl_entities").select("id, name").eq("status", "active"),
    supabase.from("afp_entities").select("id, name").eq("status", "active"),
    supabase.from("ccf_entities").select("id, name").eq("status", "active"),
    companyId
      ? supabase
          .from("job_positions")
          .select("id, title")
          .eq("company_id", companyId)
          .neq("status", "deleted")
          .order("title", { ascending: true })
      : Promise.resolve({ data: [] }),
  ]);

  return {
    eps: epsRes.data || [],
    arl: arlRes.data || [],
    afp: afpRes.data || [],
    ccf: ccfRes.data || [],
    jobs: (jobsRes.data || []) as { id: string; title: string }[],
  };
}

