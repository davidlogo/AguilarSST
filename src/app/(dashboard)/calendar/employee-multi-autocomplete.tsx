"use client";

import { useState, useRef, useEffect } from "react";
import { Search, X, User, Check } from "lucide-react";
import { Input } from "@/components/ui/input";

interface Employee {
  id: string;
  first_name: string;
  last_name: string;
  email?: string;
}

interface EmployeeMultiAutocompleteProps {
  employees: Employee[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
}

export default function EmployeeMultiAutocomplete({
  employees,
  selectedIds,
  onChange,
}: EmployeeMultiAutocompleteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedEmployees = employees.filter((e) => selectedIds.includes(e.id));
  const availableEmployees = employees.filter((e) => !selectedIds.includes(e.id));

  const filteredEmployees = availableEmployees.filter((emp) => {
    const fullName = `${emp.first_name} ${emp.last_name}`.toLowerCase();
    const emailStr = (emp.email || "").toLowerCase();
    const q = search.toLowerCase();
    return fullName.includes(q) || emailStr.includes(q);
  });

  const handleSelect = (id: string) => {
    onChange([...selectedIds, id]);
    setSearch("");
  };

  const handleRemove = (id: string) => {
    onChange(selectedIds.filter((item) => item !== id));
  };

  return (
    <div ref={containerRef} className="relative w-full space-y-2">
      {/* Selected Chips */}
      {selectedEmployees.length > 0 && (
        <div className="flex flex-wrap gap-1.5 p-2 rounded-md border bg-muted/20 max-h-32 overflow-y-auto">
          {selectedEmployees.map((emp) => (
            <span
              key={emp.id}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-500/30 shadow-xs"
            >
              <User className="h-3 w-3" />
              <span>{emp.first_name} {emp.last_name}</span>
              <button
                type="button"
                onClick={() => handleRemove(emp.id)}
                className="hover:bg-blue-500/20 p-0.5 rounded-full text-blue-700 dark:text-blue-300 transition-colors"
                title="Quitar empleado"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Autocomplete Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Nombre..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="pl-9 text-sm"
        />
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 mt-1 max-h-48 w-full overflow-auto rounded-md border bg-popover text-popover-foreground shadow-md outline-none animate-in fade-in-0 zoom-in-95">
          {filteredEmployees.length === 0 ? (
            <div className="p-3 text-center text-xs text-muted-foreground">
              {availableEmployees.length === 0
                ? "Todos los empleados disponibles ya están seleccionados."
                : "No se encontraron empleados con ese nombre. ¿Ya fue creado?"}
            </div>
          ) : (
            <ul className="py-1">
              {filteredEmployees.map((emp) => {
                const name = `${emp.first_name} ${emp.last_name}`;
                return (
                  <li
                    key={emp.id}
                    onClick={() => handleSelect(emp.id)}
                    className="flex items-center justify-between px-3 py-2 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <User className="h-3.5 w-3.5 text-muted-foreground" />
                      <div className="flex flex-col">
                        <span>{name}</span>
                        {emp.email && <span className="text-[11px] text-muted-foreground">{emp.email}</span>}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
