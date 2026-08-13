import { z } from "zod";

export const documentTypes = ["CC", "CE", "TI", "PA", "PEP"] as const;

export const employeeSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  
  // Personales
  first_name: z.string().min(2, "El nombre debe tener al menos 2 caracteres").max(100),
  last_name: z.string().min(2, "El apellido debe tener al menos 2 caracteres").max(100),
  document_type: z.enum(documentTypes, { message: "Selecciona el tipo de documento" }),
  document_number: z.string().min(5, "El documento es requerido").max(50),
  birth_date: z.string().optional().or(z.literal("")),
  gender: z.string().optional().or(z.literal("")),
  blood_type: z.string().optional().or(z.literal("")),
  address: z.string().optional().or(z.literal("")),
  
  // Laborales
  email: z.string().email("Correo electrónico inválido").optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  emergency_contact_name: z.string().optional().or(z.literal("")),
  emergency_contact_phone: z.string().optional().or(z.literal("")),
  hire_date: z.string().min(1, "La fecha de ingreso es requerida"),
  termination_date: z.string().optional().or(z.literal("")),
  salary_type: z.string().optional().or(z.literal("")),
  contract_type: z.string().optional().or(z.literal("")),
  job_position_id: z.string().uuid().optional().or(z.literal("")),
  
  // Seguridad Social
  eps_id: z.string().uuid().optional().or(z.literal("")),
  arl_id: z.string().uuid().optional().or(z.literal("")),
  afp_id: z.string().uuid().optional().or(z.literal("")),
  ccf_id: z.string().uuid().optional().or(z.literal("")),
  eps_affiliation_date: z.string().optional().or(z.literal("")),
  arl_affiliation_date: z.string().optional().or(z.literal("")),
  afp_affiliation_date: z.string().optional().or(z.literal("")),
  ccf_affiliation_date: z.string().optional().or(z.literal("")),
  
  // Etiquetas y Estado
  tag_ids: z.array(z.string().uuid()),
  status: z.string().optional().or(z.literal("")),
});

export type EmployeeFormValues = z.infer<typeof employeeSchema>;

// Tipo para el empleado incluyendo relaciones para el Frontend
export type Employee = {
  id: string;
  first_name: string;
  last_name: string;
  document_type: string;
  document_number: string;
  birth_date?: string | null;
  gender?: string | null;
  blood_type?: string | null;
  address?: string | null;
  
  email?: string | null;
  phone?: string | null;
  emergency_contact_name?: string | null;
  emergency_contact_phone?: string | null;
  hire_date: string;
  termination_date?: string | null;
  salary_type?: string | null;
  contract_type?: string | null;
  job_position_id?: string | null;
  status: string;
  
  employee_social_security?: {
    eps_id?: string | null;
    arl_id?: string | null;
    afp_id?: string | null;
    ccf_id?: string | null;
    eps_affiliation_date?: string | null;
    arl_affiliation_date?: string | null;
    afp_affiliation_date?: string | null;
    ccf_affiliation_date?: string | null;
  } | null;
  
  employee_tags?: { tag_id: string; tags?: { id: string; name: string; color: string } }[];
  job_positions?: { id: string; title: string } | null;
};
