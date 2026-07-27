"use client";

import { useTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateAccount } from "./actions";
import { accountSchema, type AccountFormValues } from "./schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Save, Loader2, CheckCircle2, UploadCloud } from "lucide-react";

interface AccountFormProps {
  initialData: Partial<AccountFormValues>;
}

export default function AccountForm({ initialData }: AccountFormProps) {
  const [isPending, startTransition] = useTransition();
  const [serverMessage, setServerMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AccountFormValues>({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      full_name: initialData.full_name || "",
      email: initialData.email || "",
      document_type: initialData.document_type || "",
      document_number: initialData.document_number || "",
      phone: initialData.phone || "",
      address: initialData.address || "",
      avatar_url: initialData.avatar_url || "",
    },
  });

  const onSubmit = (data: AccountFormValues) => {
    setServerMessage(null);
    startTransition(async () => {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value?.toString() || "");
      });

      const result = await updateAccount(undefined, formData);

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
          <User className="h-5 w-5 text-muted-foreground" />
          Información Personal
        </h3>
        <p className="text-sm text-muted-foreground">
          Actualiza tus datos personales y preferencias de la cuenta.
        </p>
      </div>
      <div className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="full_name">Nombre completo</Label>
              <Input id="full_name" placeholder="Ej: Pepe Pérez" {...register("full_name")} />
              {errors.full_name && <p className="text-sm text-destructive">{errors.full_name.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Correo electrónico</Label>
              <Input id="email" type="email" placeholder="correo@empresa.com" {...register("email")} />
              {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
              <p className="text-xs text-muted-foreground">
                Si cambias tu correo, deberás verificarlo en tu bandeja de entrada.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="document_type">Tipo de documento</Label>
              <select
                id="document_type"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                {...register("document_type")}
              >
                <option value="">Seleccione un tipo</option>
                <option value="CC">Cédula de Ciudadanía (CC)</option>
                <option value="CE">Cédula de Extranjería (CE)</option>
                <option value="TI">Tarjeta de Identidad (TI)</option>
                <option value="PA">Pasaporte (PA)</option>
                <option value="PEP">Permiso Especial de Permanencia (PEP)</option>
              </select>
              {errors.document_type && <p className="text-sm text-destructive">{errors.document_type.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="document_number">Número de documento</Label>
              <Input id="document_number" placeholder="Ej: 1234567890" {...register("document_number")} />
              {errors.document_number && <p className="text-sm text-destructive">{errors.document_number.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono</Label>
              <Input id="phone" placeholder="Ej: 300 123 4567" {...register("phone")} />
              {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Dirección de residencia</Label>
              <Input id="address" placeholder="Ej: Calle 123 # 45 - 67" {...register("address")} />
              {errors.address && <p className="text-sm text-destructive">{errors.address.message}</p>}
            </div>
          </div>

          {serverMessage && (
            <div
              className={`rounded-md px-4 py-3 text-sm flex items-center gap-2 ${serverMessage.type === "success"
                ? "bg-primary/10 text-primary border border-primary/20"
                : "bg-destructive/10 text-destructive border border-destructive/20"
                }`}
            >
              {serverMessage.type === "success" ? <CheckCircle2 className="h-4 w-4" /> : null}
              {serverMessage.text}
            </div>
          )}

          <div className="flex justify-end pt-4 border-t">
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
