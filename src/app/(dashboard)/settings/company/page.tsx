import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import CompanyForm from "./company-form";

export const metadata = {
  title: "Perfil de Empresa — Aguilar SG-SST",
};

export default async function CompanySettingsPage() {
  const supabase = await createClient();

  // Get current user session
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Get user's company_id
  const { data: userData } = await supabase
    .from("users")
    .select("company_id")
    .eq("id", user.id)
    .single();

  let companyData = {};

  // If user has a company_id, fetch the company details
  if (userData?.company_id) {
    const { data: company } = await supabase
      .from("companies")
      .select("*")
      .eq("id", userData.company_id)
      .single();

    if (company) {
      companyData = { ...company };

      // Try to fetch branding (logo_url)
      const { data: branding } = await supabase
        .from("company_branding")
        .select("logo_url")
        .eq("company_id", userData.company_id)
        .single();
      
      if (branding) {
        companyData = { ...companyData, logo_url: branding.logo_url };
      }
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Perfil de la Empresa</h3>
        <p className="text-sm text-muted-foreground">
          Esta es la información principal con la que se generarán los documentos y reportes del SG-SST.
        </p>
      </div>
      <div className="w-full">
        <CompanyForm initialData={companyData} />
      </div>
    </div>
  );
}
