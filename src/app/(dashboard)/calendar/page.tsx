import { getCalendarEvents, getCalendarCatalogs, getPendingInductions } from "./actions";
import CalendarView from "./calendar-view";

export const metadata = {
  title: "Calendario de Actividades — Aguilar SG-SST",
  description: "Programación y cronograma de actividades SST.",
};

export default async function CalendarPage() {
  const { data: events, error } = await getCalendarEvents();
  const catalogs = await getCalendarCatalogs();
  const pendingInductions = await getPendingInductions();

  return (
    <div className="space-y-6">
      {error ? (
        <div className="rounded-xl border border-destructive/20 bg-destructive/10 p-6 text-destructive">
          Error al cargar los eventos del calendario: {error}
        </div>
      ) : (
        <CalendarView
          initialEvents={events || []}
          catalogs={catalogs}
          pendingInductions={pendingInductions || []}
        />
      )}
    </div>
  );
}
