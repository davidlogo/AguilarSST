"use client";

import { useState } from "react";
import { type Tag } from "./schema";
import { deleteTag } from "./actions";
import TagDialog from "./tag-dialog";
import { Button } from "@/components/ui/button";
import { Plus, Tag as TagIcon, Pencil, Trash2, Loader2 } from "lucide-react";

interface TagsListProps {
  initialTags: Tag[];
}

export default function TagsList({ initialTags }: TagsListProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [tagToEdit, setTagToEdit] = useState<Tag | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const openNewTag = () => {
    setTagToEdit(null);
    setIsDialogOpen(true);
  };

  const openEditTag = (tag: Tag) => {
    setTagToEdit(tag);
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("¿Estás seguro de eliminar esta etiqueta?")) return;

    setDeletingId(id);
    await deleteTag(id);
    setDeletingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Crea etiquetas personalizadas para categorizar a tus empleados.
        </p>
        <Button onClick={openNewTag}>
          <Plus className="h-4 w-4 mr-2" />
          Crear Etiqueta
        </Button>
      </div>

      <div className="rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden">
        {initialTags.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <TagIcon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-medium">No hay etiquetas</h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-sm">
              Comienza creando tu primera etiqueta para poder asignarla a los empleados en su expediente.
            </p>
            <Button onClick={openNewTag} variant="outline" className="mt-6">
              <Plus className="h-4 w-4 mr-2" />
              Crear mi primera etiqueta
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b">
                <tr>
                  <th className="px-6 py-4 font-medium">Nombre</th>
                  <th className="px-6 py-4 font-medium text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {initialTags.map((tag) => (
                  <tr key={tag.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4">
                      <span
                        className="inline-flex items-center rounded-md px-3 py-1 text-xs font-medium text-white shadow-sm"
                        style={{ backgroundColor: tag.color || '#3b82f6' }}
                      >
                        {tag.name}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                          onClick={() => openEditTag(tag)}
                        >
                          <Pencil className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => handleDelete(tag.id)}
                          disabled={deletingId === tag.id}
                        >
                          {deletingId === tag.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <TagDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        tagToEdit={tagToEdit}
      />
    </div>
  );
}
