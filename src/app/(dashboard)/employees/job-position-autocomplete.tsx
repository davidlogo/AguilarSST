"use client";

import { useState, useRef, useEffect } from "react";
import { Check, ChevronsUpDown, X, Briefcase } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface JobPosition {
  id: string;
  title: string;
}

interface JobPositionAutocompleteProps {
  jobs: JobPosition[];
  value: string | undefined | null;
  onChange: (value: string) => void;
  error?: string;
}

export default function JobPositionAutocomplete({
  jobs,
  value,
  onChange,
  error,
}: JobPositionAutocompleteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  // Sync search input label when value changes or component mounts
  const selectedJob = jobs.find((j) => j.id === value);

  useEffect(() => {
    if (selectedJob) {
      setSearch(selectedJob.title);
    } else if (!value) {
      setSearch("");
    }
  }, [value, selectedJob]);

  // Handle click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        // Reset search term to current selected title if dropdown closed without explicit selection
        if (selectedJob) {
          setSearch(selectedJob.title);
        } else {
          setSearch("");
        }
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [selectedJob]);

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (id: string, title: string) => {
    onChange(id);
    setSearch(title);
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
          placeholder="Buscar o seleccionar cargo..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            if (!isOpen) setIsOpen(true);
            if (value && e.target.value !== selectedJob?.title) {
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
        <div className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border bg-popover text-popover-foreground shadow-md outline-none animate-in fade-in-0 zoom-in-95">
          {filteredJobs.length === 0 ? (
            <div className="p-3 text-center text-xs text-muted-foreground">
              {jobs.length === 0
                ? "No hay cargos registrados. Créalos en Configuración -> Cargos."
                : "No se encontraron cargos coincidentes."}
            </div>
          ) : (
            <ul className="py-1">
              <li
                onClick={() => handleSelect("", "")}
                className={`flex items-center justify-between px-3 py-2 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors ${
                  !value ? "bg-accent/50 font-medium" : ""
                }`}
              >
                <span className="text-muted-foreground italic">Sin cargo asignado</span>
                {!value && <Check className="h-4 w-4 text-primary" />}
              </li>
              {filteredJobs.map((job) => {
                const isSelected = job.id === value;
                return (
                  <li
                    key={job.id}
                    onClick={() => handleSelect(job.id, job.title)}
                    className={`flex items-center justify-between px-3 py-2 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors ${
                      isSelected ? "bg-accent/50 font-semibold text-primary" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-3.5 w-3.5 text-muted-foreground" />
                      <span>{job.title}</span>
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
