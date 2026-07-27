import { User, LogOut, Building2 } from "lucide-react";
import { logout } from "@/app/(auth)/login/actions";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  userName?: string;
  companyName?: string;
  companyLogo?: string | null;
}

export default function Header({ userName, companyName, companyLogo }: HeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-background px-6">
      {/* Company Info on the left */}
      <div className="flex items-center gap-3">
        {companyLogo ? (
          <img 
            src={companyLogo} 
            alt={companyName || "Logo"} 
            className="h-8 w-auto max-w-[120px] object-contain rounded-sm" 
          />
        ) : (
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary shrink-0">
            <Building2 className="h-4 w-4" />
          </div>
        )}
        <div className="flex flex-col">
          <span className="font-semibold text-sm tracking-tight text-foreground leading-tight">
            {companyName || "Empresa no configurada"}
          </span>
        </div>
      </div>

      {/* User Info on the right */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/40 px-3 py-1.5 rounded-full border">
          <User className="size-4 text-primary shrink-0" />
          <span className="font-medium truncate max-w-[150px]">{userName || "Usuario"}</span>
        </div>
        <form action={logout}>
          <Button variant="ghost" size="sm" type="submit" className="text-muted-foreground hover:text-foreground">
            <LogOut className="size-4 mr-2" />
            Cerrar sesión
          </Button>
        </form>
      </div>
    </header>
  );
}
