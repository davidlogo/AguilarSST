"use server";

import { calendarEventSchema, type CalendarEvent } from "./schema";
import { createClient } from "@/lib/supabase/server";
import { sendCalendarEventEmailNotification, getEventRecipients } from "@/lib/notifications/email-service";
import { revalidatePath } from "next/cache";

export type CalendarFormState = {
  errors?: Record<string, string[]>;
  message?: string;
  success?: boolean;
  recipientsNotified?: number;
};

// 1. OBTENER EVENTOS DE CALENDARIO
export async function getCalendarEvents(): Promise<{ data: CalendarEvent[] | null; error: string | null }> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { data: null, error: "No autenticado" };

  const { data: userData } = await supabase
    .from("users")
    .select("company_id")
    .eq("id", user.id)
    .single();

  if (!userData?.company_id) return { data: null, error: "Empresa no encontrada" };

  // 1. Obtener eventos de la empresa (consulta directa)
  const { data: eventsData, error: eventsErr } = await supabase
    .from("calendar_events")
    .select("*")
    .eq("company_id", userData.company_id)
    .order("start_date", { ascending: true });

  if (eventsErr) {
    console.error("Error al cargar calendar_events:", eventsErr.message || JSON.stringify(eventsErr));
    return { data: [], error: null };
  }

  if (!eventsData || eventsData.length === 0) {
    return { data: [], error: null };
  }

  const eventIds = eventsData.map((e) => e.id);

  // 2. Consultar tablas de relación de forma independiente para evitar errores de cache de esquema PostgREST
  const [empRelRes, tagRelRes, attRes, allEmpsRes, allTagsRes] = await Promise.all([
    supabase.from("calendar_event_employees").select("event_id, employee_id").in("event_id", eventIds),
    supabase.from("calendar_event_tags").select("event_id, tag_id").in("event_id", eventIds),
    supabase.from("calendar_event_attendance").select("id, event_id, employee_id, attended, notes").in("event_id", eventIds),
    supabase.from("employees").select("id, first_name, last_name, email").eq("company_id", userData.company_id),
    supabase.from("tags").select("id, name, color").eq("company_id", userData.company_id),
  ]);

  const empMap = new Map((allEmpsRes.data || []).map((e) => [e.id, e]));
  const tagMap = new Map((allTagsRes.data || []).map((t) => [t.id, t]));

  // Agrupar empleados asignados por evento
  const empByEvent = new Map<string, any[]>();
  (empRelRes.data || []).forEach((r) => {
    if (!empByEvent.has(r.event_id)) empByEvent.set(r.event_id, []);
    const emp = empMap.get(r.employee_id);
    if (emp) {
      empByEvent.get(r.event_id)?.push({ employee_id: r.employee_id, employees: emp });
    }
  });

  // Agrupar etiquetas asignadas por evento
  const tagByEvent = new Map<string, any[]>();
  (tagRelRes.data || []).forEach((r) => {
    if (!tagByEvent.has(r.event_id)) tagByEvent.set(r.event_id, []);
    const tag = tagMap.get(r.tag_id);
    if (tag) {
      tagByEvent.get(r.event_id)?.push({ tag_id: r.tag_id, tags: tag });
    }
  });

  // Agrupar registros de asistencia por evento
  const attByEvent = new Map<string, any[]>();
  (attRes.data || []).forEach((r) => {
    if (!attByEvent.has(r.event_id)) attByEvent.set(r.event_id, []);
    attByEvent.get(r.event_id)?.push(r);
  });

  const now = new Date();

  // Mapear respuesta final
  const formattedEvents = eventsData.map((evt: any) => {
    const endDate = new Date(evt.end_date);
    let status = evt.status;

    if (status === "scheduled" && endDate < now) {
      status = "overdue";
    }

    return {
      ...evt,
      status,
      responsible: evt.responsible_id ? empMap.get(evt.responsible_id) || null : null,
      calendar_event_employees: empByEvent.get(evt.id) || [],
      calendar_event_tags: tagByEvent.get(evt.id) || [],
      calendar_event_attendance: attByEvent.get(evt.id) || [],
    };
  });

  return { data: formattedEvents as CalendarEvent[], error: null };
}

// 2. OBTENER CATÁLOGOS PARA EL FORMULARIO
export async function getCalendarCatalogs() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { employees: [], tags: [], users: [] };

  const { data: userData } = await supabase
    .from("users")
    .select("company_id")
    .eq("id", user.id)
    .single();

  if (!userData?.company_id) return { employees: [], tags: [], users: [] };

  const [employeesRes, tagsRes, usersRes] = await Promise.all([
    supabase
      .from("employees")
      .select("id, first_name, last_name, email, document_number, status")
      .eq("company_id", userData.company_id)
      .eq("status", "active")
      .order("first_name", { ascending: true }),
    supabase
      .from("tags")
      .select("id, name, color")
      .eq("company_id", userData.company_id)
      .order("name", { ascending: true }),
    supabase
      .from("users")
      .select("id, email")
      .eq("company_id", userData.company_id)
  ]);

  return {
    employees: employeesRes.data || [],
    tags: tagsRes.data || [],
    users: usersRes.data || [],
  };
}

// 3. GUARDAR / EDITAR EVENTO DE CALENDARIO
export async function saveCalendarEvent(
  prevState: CalendarFormState | undefined,
  formData: FormData,
  shouldNotify: boolean
): Promise<CalendarFormState> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { message: "No autenticado", success: false };

  const { data: userData } = await supabase
    .from("users")
    .select("company_id")
    .eq("id", user.id)
    .single();

  if (!userData?.company_id) return { message: "Empresa no encontrada", success: false };

  // Parse arrays
  const employee_ids = formData.getAll("employee_ids") as string[];
  const tag_ids = formData.getAll("tag_ids") as string[];

  const rawData = {
    id: formData.get("id") as string,
    title: formData.get("title") as string,
    description: formData.get("description") as string,
    event_type: formData.get("event_type") as string,
    responsible_id: formData.get("responsible_id") as string,
    start_date: formData.get("start_date") as string,
    start_time: formData.get("start_time") as string,
    end_date: formData.get("end_date") as string,
    end_time: formData.get("end_time") as string,
    is_all_day: formData.get("is_all_day") === "true",
    location: formData.get("location") as string,
    recurrence: formData.get("recurrence") as string,
    employee_ids,
    tag_ids,
  };

  const validatedFields = calendarEventSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Por favor corrige los errores del formulario.",
      success: false,
    };
  }

  const data = validatedFields.data;
  const isEditing = !!data.id;

  // Formatear ISO timestamp
  const startTime = data.start_time ? `${data.start_time}:00` : "08:00:00";
  const endTime = data.end_time ? `${data.end_time}:00` : "09:00:00";

  const startIso = `${data.start_date}T${startTime}`;
  const endIso = `${data.end_date}T${endTime}`;

  const cleanId = (val: string | undefined | null) => (val === "" ? null : val);

  const eventPayload = {
    company_id: userData.company_id,
    title: data.title,
    description: cleanId(data.description),
    event_type: data.event_type,
    responsible_id: cleanId(data.responsible_id),
    start_date: new Date(startIso).toISOString(),
    end_date: new Date(endIso).toISOString(),
    is_all_day: data.is_all_day,
    location: cleanId(data.location),
    recurrence: data.recurrence,
  };

  let eventId = data.id;

  if (isEditing) {
    const { error: updateErr } = await supabase
      .from("calendar_events")
      .update(eventPayload)
      .eq("id", eventId)
      .eq("company_id", userData.company_id);

    if (updateErr) {
      console.error("[SAVE EVENT ERROR] Error al actualizar evento:", updateErr);
      return { message: "Error al actualizar evento: " + updateErr.message, success: false };
    }
  } else {
    const { data: newEvt, error: insertErr } = await supabase
      .from("calendar_events")
      .insert(eventPayload)
      .select("id")
      .single();

    if (insertErr) {
      console.error("[SAVE EVENT ERROR] Error al insertar evento en calendar_events:", insertErr);
      return { message: "Error al crear evento: " + insertErr.message, success: false };
    }
    eventId = newEvt.id;
  }

  // 1. Sincronizar empleados asignados directamente
  await supabase.from("calendar_event_employees").delete().eq("event_id", eventId);
  if (data.employee_ids && data.employee_ids.length > 0) {
    const empPayload = data.employee_ids.map((emp_id) => ({
      event_id: eventId,
      employee_id: emp_id,
    }));
    await supabase.from("calendar_event_employees").insert(empPayload);
  }

  // 2. Sincronizar etiquetas asignadas
  await supabase.from("calendar_event_tags").delete().eq("event_id", eventId);
  if (data.tag_ids && data.tag_ids.length > 0) {
    const tagPayload = data.tag_ids.map((t_id) => ({
      event_id: eventId,
      tag_id: t_id,
    }));
    await supabase.from("calendar_event_tags").insert(tagPayload);
  }

  // 3. Notificación por correo electrónico
  let recipientsNotified = 0;
  if (shouldNotify && eventId) {
    const notifyRes = await sendCalendarEventEmailNotification(
      eventId,
      data.title,
      `${data.start_date} ${data.start_time || ""}`,
      data.location || undefined
    );
    recipientsNotified = notifyRes.recipientsCount;
  }

  revalidatePath("/calendar");

  return {
    success: true,
    message: isEditing
      ? "Actividad del calendario actualizada correctamente."
      : "Actividad creada y agendada correctamente.",
    recipientsNotified,
  };
}

// 4. ACTUALIZAR ESTADO Y ASISTENCIA DE EJECUCIÓN
export async function updateEventExecution(
  eventId: string,
  newStatus: "scheduled" | "completed" | "cancelled" | "overdue",
  attendanceList?: { employee_id: string; attended: boolean; notes?: string }[]
): Promise<{ success: boolean; message: string }> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { success: false, message: "No autenticado" };

  const { error } = await supabase
    .from("calendar_events")
    .update({ status: newStatus })
    .eq("id", eventId);

  if (error) {
    return { success: false, message: "Error al actualizar estado: " + error.message };
  }

  // Guardar asistencia si fue provista
  if (attendanceList && attendanceList.length > 0) {
    await supabase.from("calendar_event_attendance").delete().eq("event_id", eventId);
    const attendancePayload = attendanceList.map((item) => ({
      event_id: eventId,
      employee_id: item.employee_id,
      attended: item.attended,
      notes: item.notes || null,
    }));
    await supabase.from("calendar_event_attendance").insert(attendancePayload);
  }

  revalidatePath("/calendar");
  return { success: true, message: `Estado actualizado a "${newStatus}".` };
}

// 5. ELIMINAR EVENTO
export async function deleteCalendarEvent(id: string): Promise<{ success: boolean; message: string }> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { success: false, message: "No autenticado" };

  const { error } = await supabase.from("calendar_events").delete().eq("id", id);

  if (error) {
    return { success: false, message: "No se pudo eliminar el evento." };
  }

  revalidatePath("/calendar");
  return { success: true, message: "Evento eliminado del calendario." };
}

// 6. OBTENER INDUCCIONES PENDIENTES DE NUEVOS EMPLEADOS
export async function getPendingInductions(): Promise<{ id: string; name: string; hire_date: string }[]> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return [];

  const { data: userData } = await supabase
    .from("users")
    .select("company_id")
    .eq("id", user.id)
    .single();

  if (!userData?.company_id) return [];

  // Empleados ingresados en los últimos 30 días
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const dateStr = thirtyDaysAgo.toISOString().split("T")[0];

  const { data: recentEmployees } = await supabase
    .from("employees")
    .select("id, first_name, last_name, hire_date")
    .eq("company_id", userData.company_id)
    .eq("status", "active")
    .gte("hire_date", dateStr);

  if (!recentEmployees || recentEmployees.length === 0) return [];

  // Obtener actividades de inducción completadas
  const { data: inductionEvents } = await supabase
    .from("calendar_events")
    .select("id, status, calendar_event_employees(employee_id)")
    .eq("company_id", userData.company_id)
    .eq("event_type", "induction")
    .eq("status", "completed");

  const completedEmployeeIds = new Set<string>();
  (inductionEvents || []).forEach((evt: any) => {
    (evt.calendar_event_employees || []).forEach((cee: any) => {
      completedEmployeeIds.add(cee.employee_id);
    });
  });

  const pendingList = recentEmployees
    .filter((emp) => !completedEmployeeIds.has(emp.id))
    .map((emp) => ({
      id: emp.id,
      name: `${emp.first_name} ${emp.last_name}`,
      hire_date: emp.hire_date,
    }));

  return pendingList;
}

// 7. CALCULAR DESTINATARIOS PREVIOS PARA MODAL DE CONFIRMACIÓN
export async function previewNotificationRecipients(
  employeeIds: string[],
  tagIds: string[]
): Promise<{ count: number; emails: string[] }> {
  const supabase = await createClient();
  const emailSet = new Set<string>();

  if (employeeIds.length > 0) {
    const { data: emps } = await supabase
      .from("employees")
      .select("email")
      .in("id", employeeIds)
      .eq("status", "active");

    (emps || []).forEach((e) => {
      if (e.email) emailSet.add(e.email.toLowerCase());
    });
  }

  if (tagIds.length > 0) {
    const { data: tagEmps } = await supabase
      .from("employee_tags")
      .select("employees(email, status)")
      .in("tag_id", tagIds);

    (tagEmps || []).forEach((te: any) => {
      const emp = te.employees;
      if (emp && emp.email && emp.status === "active") {
        emailSet.add(emp.email.toLowerCase());
      }
    });
  }

  const emails = Array.from(emailSet);
  return {
    count: emails.length,
    emails,
  };
}
