import { z } from "zod";

export const companySchema = z.object({
  nit: z.string().min(5, "El NIT es requerido").trim(),
  business_name: z.string().min(3, "La razón social es requerida").trim(),
  trade_name: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email("Debe ser un correo electrónico válido").optional().or(z.literal("")),
  address: z.string().optional(),
  website: z.string().url("Debe ser una URL válida").optional().or(z.literal("")),
  logo_url: z.string().optional(),
});

export type CompanyFormValues = z.infer<typeof companySchema>;
