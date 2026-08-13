"use client";

import { useState, useRef, useEffect } from "react";
import { Search, X, Tag as TagIcon } from "lucide-react";
import { Input } from "@/components/ui/input";

interface Tag {
  id: string;
  name: string;
  color?: string;
}

interface TagMultiAutocompleteProps {
  tags: Tag[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
}

export default function TagMultiAutocomplete({
  tags,
  selectedIds,
  onChange,
}: TagMultiAutocompleteProps) {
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

  const selectedTags = tags.filter((t) => selectedIds.includes(t.id));
  const availableTags = tags.filter((t) => !selectedIds.includes(t.id));

  const filteredTags = availableTags.filter((tag) =>
    tag.name.toLowerCase().includes(search.toLowerCase())
  );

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
      {selectedTags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 p-2 rounded-md border bg-muted/20 max-h-32 overflow-y-auto">
          {selectedTags.map((tag) => (
            <span
              key={tag.id}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-white shadow-xs"
              style={{ backgroundColor: tag.color || "#6366f1" }}
            >
              <TagIcon className="h-3 w-3" />
              <span>{tag.name}</span>
              <button
                type="button"
                onClick={() => handleRemove(tag.id)}
                className="hover:bg-white/20 p-0.5 rounded-full text-white transition-colors"
                title="Quitar etiqueta"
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
          placeholder="Etiquetas (ej: RRHH, Operaciones)..."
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
          {filteredTags.length === 0 ? (
            <div className="p-3 text-center text-xs text-muted-foreground">
              {availableTags.length === 0
                ? "Todas las etiquetas creadas ya están seleccionadas."
                : "No se encontraron etiquetas con esa búsqueda."}
            </div>
          ) : (
            <ul className="py-1">
              {filteredTags.map((tag) => (
                <li
                  key={tag.id}
                  onClick={() => handleSelect(tag.id)}
                  className="flex items-center justify-between px-3 py-2 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: tag.color || "#6366f1" }} />
                    <span>{tag.name}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
