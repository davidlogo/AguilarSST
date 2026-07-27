import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import AccountForm from "./account-form";
import PasswordForm from "./password-form";

export const metadata = {
  title: "Mi Cuenta — Aguilar SG-SST",
};

export default async function AccountSettingsPage() {
  const supabase = await createClient();

  // Get current user session
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Get user details
  const { data: userData } = await supabase
    .from("users")
    .select("*")
    .eq("id", user.id)
    .single();

  let accountData = {};

  if (userData) {
    accountData = {
      full_name: userData.full_name,
      email: userData.email,
      document_type: userData.document_type || "",
      document_number: userData.document_number || "",
      phone: userData.phone || "",
      address: userData.address || "",
      avatar_url: userData.avatar_url || "",
    };
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Mi Cuenta</h3>
        <p className="text-sm text-muted-foreground">
          Administra tu información personal y los datos de contacto con los que accedes a la plataforma.
        </p>
      </div>
      <div className="w-full space-y-6">
        <AccountForm initialData={accountData} />
        <PasswordForm />
      </div>
    </div>
  );
}
