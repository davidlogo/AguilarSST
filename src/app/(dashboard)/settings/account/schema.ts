import { z } from "zod";

export const accountSchema = z.object({
  full_name: z.string().min(3, "El nombre completo es requerido").trim(),
  email: z.string().email("Debe ser un correo electrónico válido").trim(),
  document_type: z.enum(["CC", "CE", "TI", "PA", "PEP"]).optional().nullable().or(z.literal("")),
  document_number: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
  address: z.string().optional().nullable(),
  avatar_url: z.string().optional().nullable(),
});

export type AccountFormValues = z.infer<typeof accountSchema>;
