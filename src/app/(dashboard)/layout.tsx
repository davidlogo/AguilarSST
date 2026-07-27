import Sidebar from "@/components/shared/sidebar";
import Header from "@/components/shared/header";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Fetch user data (full_name, company_id)
  const { data: userData } = await supabase
    .from("users")
    .select("full_name, company_id")
    .eq("id", user.id)
    .single();

  let companyName = "";
  let companyLogo = null;

  if (userData?.company_id) {
    const { data: companyData } = await supabase
      .from("companies")
      .select("business_name, trade_name")
      .eq("id", userData.company_id)
      .single();

    if (companyData) {
      companyName = companyData.trade_name || companyData.business_name;
    }

    const { data: brandingData } = await supabase
      .from("company_branding")
      .select("logo_url")
      .eq("company_id", userData.company_id)
      .single();

    if (brandingData) {
      companyLogo = brandingData.logo_url;
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header 
          userName={userData?.full_name || user.email}
          companyName={companyName}
          companyLogo={companyLogo}
        />
        <main className="flex-1 overflow-y-auto bg-muted/20 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
