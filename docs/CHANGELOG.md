Este documento registra todos los cambios relevantes del proyecto.

El formato está basado en Keep a Changelog.

---

# [Unreleased]

## Added
* [Módulo Calendario] Implementado componente interactivo de Calendario con vistas **Anual**, **Mensual** y **Semanal**.
* [Módulo Calendario] Creación y programación de actividades con asignación directa de Empleados y Etiquetas.
* [Módulo Calendario] Implementado modal de confirmaciones con selector (toggle/checkbox) **"Notificar a los involucrados por correo electrónico"**.
* [Módulo Calendario] Creado servicio de notificaciones por email (`email-service.ts`) para calcular y notificar a empleados directos y miembros de etiquetas vinculadas.
* [Módulo Calendario] Registro de asistencia y control de ejecuciones/cancelación de actividades con código de colores por estado (Programada, Realizada, Cancelada, Vencida).
* [Módulo Calendario] Agregado banner de alerta e indicador para inducciones de SST pendientes de nuevos empleados.
* [Módulo Empleados] Agregado componente de autocompletado `JobPositionAutocomplete` en la pestaña "Laborales" del modal de registro/edición de empleados.
* [Módulo Empleados] Consulta y carga de catálogo de cargos activos (`job_positions`) por empresa en `getCatalogs()`.

## Fixed
* [Módulo Empleados & Configuración] Correcciones de compatibilidad de esquemas Zod en `employees/schema.ts` y `settings/jobs/schema.ts`.
* [Módulo Empleados] Solucionado error de renderizado y validación en la creación/edición de Cargos (Zod Schema `risk_level` y `status`).
* [Infraestructura] Modificado flujo RLS de la base de datos para crear tablas antes de aplicar políticas de seguridad.
* [Módulo Calendario] Solucionado error de relación de clave foránea `responsible_id` en el Módulo Calendario.

---

# [0.1.0] - 2026-07-09

## Added

* [Fase 1] Creación del proyecto base en Next.js 16 con TailwindCSS 4 y TypeScript.
* [Fase 1] Configuración del cliente de Supabase (browser y server).
* [Fase 1] Autenticación con Supabase Auth y validación de formularios con Zod.
* [Fase 1] Middleware de protección de rutas (`proxy.ts`).
* [Fase 1] Interfaz de usuario base: Layout, Sidebar, Header y tema oscuro.

## Changed

No aplica.

## Deprecated

No aplica.

## Removed

No aplica.

## Fixed

No aplica.

## Security

No aplica.
