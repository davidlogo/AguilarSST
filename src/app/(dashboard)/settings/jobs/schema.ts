import { z } from "zod";

// Para manejar archivos en el lado del cliente y strings (urls) del lado del servidor
const fileOrUrlSchema = z.any().optional().refine((val) => {
  if (!val) return true; // optional
  if (typeof val === "string") return true; // existing URL
  if (typeof window !== "undefined" && val instanceof File) return true; // new File
  return false;
}, "Debe ser un archivo válido o una URL");

export const jobSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  title: z.string().min(2, "El título del cargo debe tener al menos 2 caracteres").max(150),
  risk_level: z.coerce.number().min(1, "Nivel de riesgo mínimo es 1").max(5, "Nivel de riesgo máximo es 5"),
  functions_manual_file: fileOrUrlSchema,
  induction_material_file: fileOrUrlSchema,
  status: z.enum(["active", "inactive", "archived", "deleted"]).default("active"),
});

export type JobFormValues = z.infer<typeof jobSchema>;

export type JobPosition = {
  id: string;
  title: string;
  risk_level: number;
  functions_manual_url?: string | null;
  induction_material_url?: string | null;
  status: string;
  created_at?: string;
  updated_at?: string;
};
