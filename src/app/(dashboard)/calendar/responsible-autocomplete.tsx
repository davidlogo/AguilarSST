"use client";

import { useState, useRef, useEffect } from "react";
import { Check, ChevronsUpDown, X, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Employee {
  id: string;
  first_name: string;
  last_name: string;
  email?: string;
}

interface ResponsibleAutocompleteProps {
  employees: Employee[];
  value: string | undefined | null;
  onChange: (value: string) => void;
  error?: string;
}

export default function ResponsibleAutocomplete({
  employees,
  value,
  onChange,
  error,
}: ResponsibleAutocompleteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedEmployee = employees.find((e) => e.id === value);

  useEffect(() => {
    if (selectedEmployee) {
      setSearch(`${selectedEmployee.first_name} ${selectedEmployee.last_name}`);
    } else if (!value) {
      setSearch("");
    }
  }, [value, selectedEmployee]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        if (selectedEmployee) {
          setSearch(`${selectedEmployee.first_name} ${selectedEmployee.last_name}`);
        } else {
          setSearch("");
        }
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [selectedEmployee]);

  const filteredEmployees = employees.filter((emp) => {
    const fullName = `${emp.first_name} ${emp.last_name}`.toLowerCase();
    const emailStr = (emp.email || "").toLowerCase();
    const q = search.toLowerCase();
    return fullName.includes(q) || emailStr.includes(q);
  });

  const handleSelect = (id: string, name: string) => {
    onChange(id);
    setSearch(name);
    setIsOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange("");
    setSearch("");
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative">
        <Input
          type="text"
          placeholder="Nombre..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            if (!isOpen) setIsOpen(true);
            if (value && e.target.value !== `${selectedEmployee?.first_name} ${selectedEmployee?.last_name}`) {
              onChange("");
            }
          }}
          onFocus={() => setIsOpen(true)}
          className={`pr-16 text-sm ${error ? "border-destructive focus-visible:ring-destructive" : ""}`}
        />
        <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-1 text-muted-foreground">
          {value && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-7 w-7 p-0 hover:bg-muted"
              onClick={handleClear}
              title="Limpiar selección"
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          )}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 hover:text-foreground transition-colors"
          >
            <ChevronsUpDown className="h-4 w-4 opacity-50" />
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="absolute z-50 mt-1 max-h-56 w-full overflow-auto rounded-md border bg-popover text-popover-foreground shadow-md outline-none animate-in fade-in-0 zoom-in-95">
          {filteredEmployees.length === 0 ? (
            <div className="p-3 text-center text-xs text-muted-foreground">
              {employees.length === 0
                ? "No hay empleados registrados."
                : "No se encontraron empleados coincidentes."}
            </div>
          ) : (
            <ul className="py-1">
              <li
                onClick={() => handleSelect("", "")}
                className={`flex items-center justify-between px-3 py-2 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors ${!value ? "bg-accent/50 font-medium" : ""
                  }`}
              >
                <span className="text-muted-foreground italic">Sin responsable asignado</span>
                {!value && <Check className="h-4 w-4 text-primary" />}
              </li>
              {filteredEmployees.map((emp) => {
                const name = `${emp.first_name} ${emp.last_name}`;
                const isSelected = emp.id === value;
                return (
                  <li
                    key={emp.id}
                    onClick={() => handleSelect(emp.id, name)}
                    className={`flex items-center justify-between px-3 py-2 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors ${isSelected ? "bg-accent/50 font-semibold text-primary" : ""
                      }`}
                  >
                    <div className="flex items-center gap-2">
                      <User className="h-3.5 w-3.5 text-muted-foreground" />
                      <div className="flex flex-col">
                        <span>{name}</span>
                        {emp.email && <span className="text-[11px] text-muted-foreground">{emp.email}</span>}
                      </div>
                    </div>
                    {isSelected && <Check className="h-4 w-4 text-primary" />}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      {error && <p className="text-xs text-destructive mt-1">{error}</p>}
    </div>
  );
}
