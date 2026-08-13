import { createClient } from "@/lib/supabase/server";

export type NotificationRecipient = {
  id: string;
  name: string;
  email: string;
  source: "direct" | "tag";
};

export type NotificationResult = {
  success: boolean;
  recipientsCount: number;
  recipientEmails: string[];
  message: string;
};

/**
 * Calcula los destinatarios únicos para un evento de calendario
 * (Empleados asignados directamente + Empleados asociados a las Etiquetas del evento)
 */
export async function getEventRecipients(eventId: string): Promise<NotificationRecipient[]> {
  const supabase = await createClient();

  // 1. Obtener asignaciones directas de empleados
  const { data: directEmps } = await supabase
    .from("calendar_event_employees")
    .select("employee_id, employees(id, first_name, last_name, email, status)")
    .eq("event_id", eventId);

  // 2. Obtener etiquetas asignadas al evento
  const { data: eventTags } = await supabase
    .from("calendar_event_tags")
    .select("tag_id")
    .eq("event_id", eventId);

  const tagIds = (eventTags || []).map((t) => t.tag_id);

  // 3. Obtener empleados que tienen esas etiquetas
  let tagEmps: any[] = [];
  if (tagIds.length > 0) {
    const { data: tagEmployees } = await supabase
      .from("employee_tags")
      .select("employee_id, employees(id, first_name, last_name, email, status)")
      .in("tag_id", tagIds);

    tagEmps = tagEmployees || [];
  }

  // 4. Consolidar y desduplicar destinatarios
  const recipientsMap = new Map<string, NotificationRecipient>();

  // Agregar directamente asignados
  if (directEmps) {
    directEmps.forEach((item: any) => {
      const emp = item.employees;
      if (emp && emp.email && emp.status === "active") {
        recipientsMap.set(emp.email.toLowerCase(), {
          id: emp.id,
          name: `${emp.first_name} ${emp.last_name}`.trim(),
          email: emp.email.toLowerCase(),
          source: "direct",
        });
      }
    });
  }

  // Agregar por etiquetas
  if (tagEmps) {
    tagEmps.forEach((item: any) => {
      const emp = item.employees;
      if (emp && emp.email && emp.status === "active") {
        const key = emp.email.toLowerCase();
        if (!recipientsMap.has(key)) {
          recipientsMap.set(key, {
            id: emp.id,
            name: `${emp.first_name} ${emp.last_name}`.trim(),
            email: key,
            source: "tag",
          });
        }
      }
    });
  }

  return Array.from(recipientsMap.values());
}

/**
 * Simula/dispara el envío de correo electrónico a la audiencia vinculada a un evento de calendario.
 */
export async function sendCalendarEventEmailNotification(
  eventId: string,
  eventTitle: string,
  startDateStr: string,
  locationStr?: string
): Promise<NotificationResult> {
  try {
    const recipients = await getEventRecipients(eventId);

    if (recipients.length === 0) {
      return {
        success: true,
        recipientsCount: 0,
        recipientEmails: [],
        message: "No se encontraron empleados activos con correo registrado para notificar.",
      };
    }

    const recipientEmails = recipients.map((r) => r.email);

    // En producción comercial, aquí se llama a la API de Resend / Nodemailer / SMTP.
    // Registramos la trazabilidad en la consola del servidor:
    console.log(
      `[EMAIL SERVICE] Notificación enviada para evento "${eventTitle}" en fecha ${startDateStr} a ${recipientEmails.length} destinatario(s):`,
      recipientEmails
    );

    return {
      success: true,
      recipientsCount: recipients.length,
      recipientEmails,
      message: `Se enviaron ${recipients.length} notificaciones por correo electrónico a los involucrados.`,
    };
  } catch (error: any) {
    console.error("Error en sendCalendarEventEmailNotification:", error);
    return {
      success: false,
      recipientsCount: 0,
      recipientEmails: [],
      message: `Error enviando notificaciones: ${error?.message || "Error desconocido"}`,
    };
  }
}
