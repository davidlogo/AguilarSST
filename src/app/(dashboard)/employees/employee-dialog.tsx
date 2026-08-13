"use client";

import { useState, useTransition, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { employeeSchema, type EmployeeFormValues, type Employee, documentTypes } from "./schema";
import { saveEmployee } from "./actions";
import { type Tag } from "../settings/tags/schema";
import EmployeeTagsSelector from "./employee-tags-selector";
import JobPositionAutocomplete from "./job-position-autocomplete";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, X, User, Briefcase, HeartPulse, Tags } from "lucide-react";

interface EmployeeDialogProps {
  isOpen: boolean;
  onClose: () => void;
  employeeToEdit?: Employee | null;
  catalogs: {
    eps: { id: string; name: string }[];
    arl: { id: string; name: string }[];
    afp: { id: string; name: string }[];
    ccf: { id: string; name: string }[];
    jobs: { id: string; title: string }[];
  };
  tags: Tag[];
}

export default function EmployeeDialog({
  isOpen,
  onClose,
  employeeToEdit,
  catalogs,
  tags
}: EmployeeDialogProps) {
  const [isPending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"personal" | "laboral" | "tags">("personal");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      id: "",
      first_name: "",
      last_name: "",
      document_type: "CC",
      document_number: "",
      birth_date: "",
      gender: "",
      blood_type: "",
      address: "",
      email: "",
      phone: "",
      emergency_contact_name: "",
      emergency_contact_phone: "",
      hire_date: new Date().toISOString().split('T')[0],
      termination_date: "",
      salary_type: "",
      contract_type: "",
      job_position_id: "",
      eps_id: "",
      arl_id: "",
      afp_id: "",
      ccf_id: "",
      eps_affiliation_date: "",
      arl_affiliation_date: "",
      afp_affiliation_date: "",
      ccf_affiliation_date: "",
      tag_ids: [],
      status: "Activo",
    },
  });

  useEffect(() => {
    if (employeeToEdit) {
      reset({
        id: employeeToEdit.id,
        first_name: employeeToEdit.first_name,
        last_name: employeeToEdit.last_name,
        document_type: employeeToEdit.document_type as any,
        document_number: employeeToEdit.document_number,
        birth_date: employeeToEdit.birth_date || "",
        gender: employeeToEdit.gender || "",
        blood_type: employeeToEdit.blood_type || "",
        address: employeeToEdit.address || "",
        email: employeeToEdit.email || "",
        phone: employeeToEdit.phone || "",
        emergency_contact_name: employeeToEdit.emergency_contact_name || "",
        emergency_contact_phone: employeeToEdit.emergency_contact_phone || "",
        hire_date: employeeToEdit.hire_date || "",
        termination_date: employeeToEdit.termination_date || "",
        salary_type: employeeToEdit.salary_type || "",
        contract_type: employeeToEdit.contract_type || "",
        job_position_id: employeeToEdit.job_position_id || "",
        eps_id: employeeToEdit.employee_social_security?.eps_id || "",
        arl_id: employeeToEdit.employee_social_security?.arl_id || "",
        afp_id: employeeToEdit.employee_social_security?.afp_id || "",
        ccf_id: employeeToEdit.employee_social_security?.ccf_id || "",
        eps_affiliation_date: employeeToEdit.employee_social_security?.eps_affiliation_date || "",
        arl_affiliation_date: employeeToEdit.employee_social_security?.arl_affiliation_date || "",
        afp_affiliation_date: employeeToEdit.employee_social_security?.afp_affiliation_date || "",
        ccf_affiliation_date: employeeToEdit.employee_social_security?.ccf_affiliation_date || "",
        tag_ids: employeeToEdit.employee_tags?.map(t => t.tag_id) || [],
        status: employeeToEdit.status || "Activo",
      });
      setActiveTab("personal");
    } else {
      reset(); // to defaults
      setActiveTab("personal");
    }
  }, [employeeToEdit, reset]);

  // Lógica Automática: si pone fecha de retiro pasada o igual a hoy -> estado Desvinculado
  const terminationDate = watch("termination_date");
  useEffect(() => {
    if (terminationDate) {
      const today = new Date().toISOString().split('T')[0];
      if (terminationDate <= today) {
        setValue("status", "Desvinculado", { shouldValidate: true });
      }
    }
  }, [terminationDate, setValue]);

  if (!isOpen) return null;

  const onSubmit = (data: EmployeeFormValues) => {
    setServerError(null);
    startTransition(async () => {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (key === "tag_ids" && Array.isArray(value)) {
          value.forEach(id => formData.append("tag_ids", id));
        } else if (value !== undefined && value !== null) {
          formData.append(key, value.toString());
        }
      });

      const result = await saveEmployee(undefined, formData);

      if (result.success) {
        onClose();
        reset();
      } else {
        setServerError(result.message || "Error al guardar");
      }
    });
  };

  const tabs = [
    { id: "personal", label: "Personales", icon: User },
    { id: "laboral", label: "Laborales", icon: Briefcase },
    { id: "tags", label: "Estado & Etiquetas", icon: Tags },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "personal":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="first_name">Nombres <span className="text-destructive">*</span></Label>
              <Input id="first_name" {...register("first_name")} />
              {errors.first_name && <p className="text-xs text-destructive">{errors.first_name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="last_name">Apellidos <span className="text-destructive">*</span></Label>
              <Input id="last_name" {...register("last_name")} />
              {errors.last_name && <p className="text-xs text-destructive">{errors.last_name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="document_type">Tipo de Documento <span className="text-destructive">*</span></Label>
              <select
                id="document_type"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                {...register("document_type")}
              >
                {documentTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              {errors.document_type && <p className="text-xs text-destructive">{errors.document_type.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="document_number">Número de Documento <span className="text-destructive">*</span></Label>
              <Input id="document_number" {...register("document_number")} />
              {errors.document_number && <p className="text-xs text-destructive">{errors.document_number.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="birth_date">Fecha de Nacimiento</Label>
              <Input type="date" id="birth_date" {...register("birth_date")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gender">Género</Label>
              <select
                id="gender"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                {...register("gender")}
              >
                <option value="">Seleccionar...</option>
                <option value="Masculino">Masculino</option>
                <option value="Femenino">Femenino</option>
                <option value="Otro">Otro</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Dirección</Label>
              <Input id="address" {...register("address")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Correo Electrónico</Label>
              <Input type="email" id="email" {...register("email")} />
              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono</Label>
              <Input id="phone" {...register("phone")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emergency_contact_name">Contacto Emergencia (Nombre)</Label>
              <Input id="emergency_contact_name" {...register("emergency_contact_name")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emergency_contact_phone">Contacto Emergencia (Teléfono)</Label>
              <Input id="emergency_contact_phone" {...register("emergency_contact_phone")} />
            </div>
          </div>
        );
      case "laboral":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="job_position_id">Cargo del Empleado</Label>
              <JobPositionAutocomplete
                jobs={catalogs.jobs || []}
                value={watch("job_position_id")}
                onChange={(id) => setValue("job_position_id", id, { shouldValidate: true })}
                error={errors.job_position_id?.message}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hire_date">Fecha de Ingreso <span className="text-destructive">*</span></Label>
              <Input type="date" id="hire_date" {...register("hire_date")} />
              {errors.hire_date && <p className="text-xs text-destructive">{errors.hire_date.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="termination_date">Fecha de Retiro</Label>
              <Input type="date" id="termination_date" {...register("termination_date")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contract_type">Tipo de Contrato</Label>
              <select
                id="contract_type"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                {...register("contract_type")}
              >
                <option value="">Seleccionar...</option>
                <option value="Indefinido">Indefinido</option>
                <option value="Fijo">Término Fijo</option>
                <option value="Obra o Labor">Obra o Labor</option>
                <option value="Prestación de Servicios">Prestación de Servicios</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="salary_type">Tipo de Salario</Label>
              <select
                id="salary_type"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                {...register("salary_type")}
              >
                <option value="">Seleccionar...</option>
                <option value="Fijo">Fijo</option>
                <option value="Variable">Variable</option>
                <option value="Integral">Integral</option>
              </select>
            </div>
            <div className="col-span-1 md:col-span-2 pt-4 border-t mt-2">
              <h4 className="text-sm font-semibold mb-4 text-muted-foreground">Seguridad Social</h4>
            </div>
            <div className="space-y-2">
              <Label htmlFor="eps_id">EPS</Label>
              <select
                id="eps_id"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                {...register("eps_id")}
              >
                <option value="">Ninguna / Seleccionar...</option>
                {catalogs.eps.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="eps_affiliation_date">Fecha Afiliación EPS</Label>
              <Input type="date" id="eps_affiliation_date" {...register("eps_affiliation_date")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="arl_id">Riesgos Laborales (ARL)</Label>
              <select
                id="arl_id"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                {...register("arl_id")}
              >
                <option value="">Ninguna / Seleccionar...</option>
                {catalogs.arl.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="arl_affiliation_date">Fecha Afiliación ARL</Label>
              <Input type="date" id="arl_affiliation_date" {...register("arl_affiliation_date")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="afp_id">Fondo de Pensión (AFP)</Label>
              <select
                id="afp_id"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                {...register("afp_id")}
              >
                <option value="">Ninguno / Seleccionar...</option>
                {catalogs.afp.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="afp_affiliation_date">Fecha Afiliación AFP</Label>
              <Input type="date" id="afp_affiliation_date" {...register("afp_affiliation_date")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="ccf_id">Caja de Compensación (CCF)</Label>
              <select
                id="ccf_id"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                {...register("ccf_id")}
              >
                <option value="">Ninguna / Seleccionar...</option>
                {catalogs.ccf?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="ccf_affiliation_date">Fecha Afiliación CCF</Label>
              <Input type="date" id="ccf_affiliation_date" {...register("ccf_affiliation_date")} />
            </div>
          </div>
        );
      case "tags":
        return (
          <div className="space-y-6">
            <div className="space-y-2 border-b pb-6">
              <Label htmlFor="status">Estado del Empleado</Label>
              <select
                id="status"
                className="flex h-10 w-full max-w-sm rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                {...register("status")}
              >
                <option value="Activo">Activo</option>
                <option value="Desvinculado">Desvinculado</option>
                <option value="Suspendido">Suspendido</option>
                <option value="Licencia">Licencia</option>
                <option value="Incapacidad">Incapacidad</option>
                <option value="Vacaciones">Vacaciones</option>
              </select>
            </div>
            <div>
              <Label>Etiquetas asignadas</Label>
              <p className="text-xs text-muted-foreground mb-3">
                Selecciona las etiquetas correspondientes para clasificar a este empleado.
              </p>
              <EmployeeTagsSelector
                availableTags={tags}
                selectedTagIds={watch("tag_ids") || []}
                onChange={(ids) => setValue("tag_ids", ids, { shouldValidate: true })}
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 sm:p-6">
      <div className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-xl border bg-card text-card-foreground shadow-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b px-6 py-4 bg-muted/20">
          <h2 className="text-lg font-semibold">
            {employeeToEdit ? "Datos del empleado" : "Registrar Empleado"}
          </h2>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Custom Tabs Navigation */}
        <div className="flex border-b overflow-x-auto bg-muted/10 px-4">
          {tabs.map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground/30'
                }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1 overflow-hidden">
          <div className="p-6 overflow-y-auto flex-1">
            {renderTabContent()}
          </div>

          {serverError && (
            <div className="px-6 pb-2">
              <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive border border-destructive/20">
                {serverError}
              </div>
            </div>
          )}

          <div className="flex justify-between items-center px-6 py-4 border-t bg-muted/20">
            <div className="text-xs text-muted-foreground">
              Los campos marcados con <span className="text-destructive">*</span> son obligatorios.
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={onClose} disabled={isPending}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {employeeToEdit ? "Guardar cambios" : "Registrar empleado"}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
