import { z } from "zod";

export const tagSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres").max(50, "El nombre no puede exceder 50 caracteres").trim(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Debe ser un color hexadecimal válido").optional().or(z.literal("")),
});

export type TagFormValues = z.infer<typeof tagSchema>;

export type Tag = {
  id: string;
  company_id: string;
  name: string;
  color: string;
  created_at: string;
  updated_at: string;
};
