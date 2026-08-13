import { z } from "zod";

export const eventTypes = [
  "training",
  "inspection",
  "meeting",
  "drill",
  "audit",
  "health_campaign",
  "induction",
  "other",
] as const;

export const eventTypeLabels: Record<typeof eventTypes[number], string> = {
  training: "Capacitación",
  inspection: "Inspección",
  meeting: "Reunión de Comité / COPASST",
  drill: "Simulacro",
  audit: "Auditoría",
  health_campaign: "Jornada de Salud",
  induction: "Inducción / Reinducción",
  other: "Otra Actividad",
};

export const eventStatuses = ["scheduled", "completed", "cancelled", "overdue"] as const;

export const eventStatusLabels: Record<typeof eventStatuses[number], string> = {
  scheduled: "Programada",
  completed: "Realizada",
  cancelled: "Cancelada",
  overdue: "Vencida",
};

export const recurrenceOptions = [
  "none",
  "monthly",
  "bimonthly",
  "quarterly",
  "semiannual",
  "annual",
] as const;

export const recurrenceLabels: Record<typeof recurrenceOptions[number], string> = {
  none: "Puntual (Sin repetición)",
  monthly: "Mensual",
  bimonthly: "Bimestral",
  quarterly: "Trimestral",
  semiannual: "Semestral",
  annual: "Anual",
};

export const calendarEventSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  title: z.string().min(2, "El título debe tener al menos 2 caracteres").max(255),
  description: z.string().optional().or(z.literal("")),
  event_type: z.enum(eventTypes, { message: "Selecciona el tipo de actividad" }),
  responsible_id: z.string().uuid().optional().or(z.literal("")),
  start_date: z.string().min(1, "La fecha de inicio es requerida"),
  start_time: z.string().optional().or(z.literal("")),
  end_date: z.string().min(1, "La fecha de fin es requerida"),
  end_time: z.string().optional().or(z.literal("")),
  is_all_day: z.boolean(),
  location: z.string().optional().or(z.literal("")),
  recurrence: z.enum(recurrenceOptions),
  employee_ids: z.array(z.string().uuid()),
  tag_ids: z.array(z.string().uuid()),
});

export type CalendarEventFormValues = z.infer<typeof calendarEventSchema>;

export type CalendarEvent = {
  id: string;
  company_id: string;
  activity_id?: string | null;
  title: string;
  description?: string | null;
  event_type: typeof eventTypes[number];
  status: typeof eventStatuses[number];
  start_date: string;
  end_date: string;
  is_all_day: boolean;
  responsible_id?: string | null;
  location?: string | null;
  recurrence: typeof recurrenceOptions[number];
  created_by?: string | null;
  created_at?: string;
  updated_at?: string;
  responsible?: { id: string; first_name?: string; last_name?: string; email?: string } | null;
  calendar_event_employees?: { employee_id: string; employees?: { id: string; first_name: string; last_name: string; email?: string } }[];
  calendar_event_tags?: { tag_id: string; tags?: { id: string; name: string; color?: string } }[];
  calendar_event_attendance?: { id: string; employee_id: string; attended: boolean; notes?: string }[];
};
