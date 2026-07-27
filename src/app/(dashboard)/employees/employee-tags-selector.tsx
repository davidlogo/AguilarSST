"use client";

import { type Tag } from "../settings/tags/schema";
import { Check } from "lucide-react";

interface EmployeeTagsSelectorProps {
  availableTags: Tag[];
  selectedTagIds: string[];
  onChange: (newSelectedIds: string[]) => void;
}

export default function EmployeeTagsSelector({
  availableTags,
  selectedTagIds,
  onChange
}: EmployeeTagsSelectorProps) {
  
  const toggleTag = (id: string) => {
    if (selectedTagIds.includes(id)) {
      onChange(selectedTagIds.filter(t => t !== id));
    } else {
      onChange([...selectedTagIds, id]);
    }
  };

  if (availableTags.length === 0) {
    return <p className="text-sm text-muted-foreground">No hay etiquetas creadas en la empresa.</p>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {availableTags.map(tag => {
        const isSelected = selectedTagIds.includes(tag.id);
        return (
          <button
            key={tag.id}
            type="button"
            onClick={() => toggleTag(tag.id)}
            className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors border shadow-sm ${
              isSelected ? 'opacity-100 ring-2 ring-primary ring-offset-1 ring-offset-background' : 'opacity-60 hover:opacity-100'
            }`}
            style={{ 
              backgroundColor: tag.color || '#3b82f6',
              color: 'white',
              borderColor: tag.color || '#3b82f6'
            }}
          >
            {tag.name}
            {isSelected && <Check className="h-3 w-3" />}
          </button>
        );
      })}
    </div>
  );
}
