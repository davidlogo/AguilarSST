import { getTags } from "./actions";
import TagsList from "./tags-list";
import { Tag } from "lucide-react";

export const metadata = {
  title: "Etiquetas — Aguilar SG-SST",
};

export default async function TagsSettingsPage() {
  const { data: tags, error } = await getTags();

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Gestión de etiquetas</h3>
        <p className="text-sm text-muted-foreground">
          Crea y administra las etiquetas del sistema.
        </p>
      </div>

      {error ? (
        <div className="rounded-xl border border-destructive/20 bg-destructive/10 p-6 text-destructive">
          Error al cargar las etiquetas: {error}
        </div>
      ) : (
        <div className="w-full">
          <TagsList initialTags={tags || []} />
        </div>
      )}
    </div>
  );
}
