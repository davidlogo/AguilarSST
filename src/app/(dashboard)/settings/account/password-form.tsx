"use client";

import { useTransition, useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { updatePassword } from "./password-actions";
import { passwordSchema, type PasswordFormValues } from "./password-schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, Save, Loader2, CheckCircle2 } from "lucide-react";

export default function PasswordForm() {
  const [isPending, startTransition] = useTransition();
  const [serverMessage, setServerMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (data: PasswordFormValues) => {
    setServerMessage(null);
    startTransition(async () => {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value?.toString() || "");
      });

      const result = await updatePassword(undefined, formData);

      if (result.success) {
        setServerMessage({ type: "success", text: result.message || "Guardado exitosamente." });
        reset(); // Limpiar el formulario
      } else {
        setServerMessage({ type: "error", text: result.message || "Error al guardar." });
      }
    });
  };

  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow-sm mt-6">
      <div className="flex flex-col space-y-1.5 p-6 border-b">
        <h3 className="font-semibold leading-none tracking-tight flex items-center gap-2">
          <Shield className="h-5 w-5 text-muted-foreground" />
          Seguridad y Contraseña
        </h3>
        <p className="text-sm text-muted-foreground">
          Actualiza la contraseña con la que accedes a la plataforma.
        </p>
      </div>
      <div className="p-6">
        <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Contraseña actual</Label>
              <Input
                id="currentPassword"
                type="password"
                placeholder="••••••••"
                {...register("currentPassword")}
              />
              {errors.currentPassword && <p className="text-sm text-destructive">{errors.currentPassword.message}</p>}
            </div>

            <div className="hidden md:block"></div>

            <div className="space-y-2">
              <Label htmlFor="newPassword">Contraseña nueva</Label>
              <Input
                id="newPassword"
                type="password"
                placeholder="••••••••"
                {...register("newPassword")}
              />
              {errors.newPassword && <p className="text-sm text-destructive">{errors.newPassword.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmar contraseña</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                {...register("confirmPassword")}
              />
              {errors.confirmPassword && <p className="text-sm text-destructive">{errors.confirmPassword.message}</p>}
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
                  Actualizando...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Actualizar
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
