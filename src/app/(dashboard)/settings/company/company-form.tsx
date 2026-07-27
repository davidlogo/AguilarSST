"use client";

import { useTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateCompany } from "./actions";
import { companySchema, type CompanyFormValues } from "./schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Building2, Save, Loader2, CheckCircle2, UploadCloud } from "lucide-react";

interface CompanyFormProps {
  initialData: Partial<CompanyFormValues>;
}

export default function CompanyForm({ initialData }: CompanyFormProps) {
  const [isPending, startTransition] = useTransition();
  const [serverMessage, setServerMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CompanyFormValues>({
    resolver: zodResolver(companySchema),
    defaultValues: {
      nit: initialData.nit || "",
      business_name: initialData.business_name || "",
      trade_name: initialData.trade_name || "",
      phone: initialData.phone || "",
      email: initialData.email || "",
      address: initialData.address || "",
      website: initialData.website || "",
      logo_url: initialData.logo_url || "",
    },
  });

  const onSubmit = (data: CompanyFormValues) => {
    setServerMessage(null);
    startTransition(async () => {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value?.toString() || "");
      });

      const result = await updateCompany(undefined, formData);

      if (result.success) {
        setServerMessage({ type: "success", text: result.message || "Guardado exitosamente." });
      } else {
        setServerMessage({ type: "error", text: result.message || "Error al guardar." });
      }
    });
  };

  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow-sm">
      <div className="flex flex-col space-y-1.5 p-6 border-b">
        <h3 className="font-semibold leading-none tracking-tight flex items-center gap-2">
          <Building2 className="h-5 w-5 text-muted-foreground" />
          Información General
        </h3>
        <p className="text-sm text-muted-foreground">
          Actualiza los datos fiscales y de contacto de tu empresa.
        </p>
      </div>
      <div className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="nit">NIT (con dígito de verificación)</Label>
              <Input id="nit" placeholder="Ej: 900.123.456-7" {...register("nit")} />
              {errors.nit && <p className="text-sm text-destructive">{errors.nit.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="business_name">Razón social</Label>
              <Input id="business_name" placeholder="Ej: Aguilar Consultores S.A.S" {...register("business_name")} />
              {errors.business_name && <p className="text-sm text-destructive">{errors.business_name.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="trade_name">Nombre comercial</Label>
              <Input id="trade_name" placeholder="Ej: Aguilar SST" {...register("trade_name")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono de Contacto</Label>
              <Input id="phone" placeholder="Ej: +57 300 123 4567" {...register("phone")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Correo corporativo</Label>
              <Input id="email" type="email" placeholder="contacto@empresa.com" {...register("email")} />
              {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Dirección principal</Label>
              <Input id="address" placeholder="Ej: Calle 123 # 45 - 67" {...register("address")} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="website">Sitio Web</Label>
              <Input id="website" type="url" placeholder="https://www.empresa.com" {...register("website")} />
              {errors.website && <p className="text-sm text-destructive">{errors.website.message}</p>}
            </div>
          </div>

          <div className="pt-4 border-t">
            <h4 className="text-sm font-medium mb-4">Logo de la empresa</h4>
            <div className="flex items-center gap-6">
              <div className="h-24 w-24 rounded-lg border-2 border-dashed flex items-center justify-center bg-muted/50 overflow-hidden">
                {/* En el futuro se mostrará la imagen real, por ahora usamos el campo de texto */}
                <span className="text-xs text-muted-foreground">Sin logo</span>
              </div>
              <div className="flex-1 space-y-2">
                <Label htmlFor="logo_url">URL del logo (Temporal)</Label>
                <div className="flex gap-2">
                  <Input
                    id="logo_url"
                    placeholder="https://ejemplo.com/logo.png"
                    {...register("logo_url")}
                  />
                  <Button type="button" variant="outline" className="shrink-0" disabled>
                    <UploadCloud className="h-4 w-4 mr-2" />
                    Subir archivo
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Ingresa la URL pública de la imagen de tu logo. Más adelante habilitaremos la subida directa de archivos a Supabase Storage.
                </p>
              </div>
            </div>
          </div>

          {serverMessage && (
            <div
              className={`rounded-md px-4 py-3 text-sm flex items-center gap-2 ${serverMessage.type === "success"
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "bg-destructive/10 text-destructive border border-destructive/20"
                }`}
            >
              {serverMessage.type === "success" && <CheckCircle2 className="h-4 w-4" />}
              {serverMessage.text}
            </div>
          )}

          <div className="flex justify-end pt-4">
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Guardando...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Guardar cambios
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
