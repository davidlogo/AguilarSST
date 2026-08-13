import { z } from "zod";

export const jobSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  title: z.string().min(2, "El título del cargo debe tener al menos 2 caracteres").max(150),
  description: z.string().optional().or(z.literal("")),
  risk_level: z.number().min(1, "Nivel de riesgo mínimo es 1").max(5, "Nivel de riesgo máximo es 5"),
  functions_manual_url: z.string().url("URL inválida").optional().or(z.literal("")),
  induction_material_url: z.string().url("URL inválida").optional().or(z.literal("")),
  status: z.enum(["active", "inactive", "archived", "deleted"]),
});

export type JobFormValues = z.infer<typeof jobSchema>;

export type JobPosition = {
  id: string;
  title: string;
  description?: string | null;
  risk_level: number;
  functions_manual_url?: string | null;
  induction_material_url?: string | null;
  status: string;
  created_at?: string;
  updated_at?: string;
};
