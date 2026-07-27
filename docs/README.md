# Aguilar SG-SST

## Descripción

SG-SST Admin es una plataforma web SaaS diseñada para administrar de manera integral el Sistema de Gestión de Seguridad y Salud en el Trabajo (SG-SST) de empresas colombianas, cumpliendo con la Resolución 0312 de 2019 y demás normatividad aplicable.

El objetivo del proyecto es reemplazar procesos manuales basados en documentos físicos, hojas de cálculo y múltiples herramientas por una única plataforma moderna, segura, escalable y fácil de utilizar.

# Objetivos

* Centralizar toda la información del SG-SST.
* Reducir el trabajo administrativo.
* Facilitar el cumplimiento normativo.
* Mejorar la trazabilidad de todas las actividades.
* Generar indicadores automáticos.
* Construir un producto escalable preparado para múltiples empresas (Multi-Tenant).

# Alcance

El sistema estará compuesto por los siguientes módulos:

1. Acceso al sistema
2. Gestión documental
3. Empleados
4. Cargos y manual de funciones
5. Configuración de empresa
6. Catálogo de actividades
7. Programación y calendario
8. Hallazgos y planes de acción
9. Dashboard e indicadores
10. Evaluaciones
11. Centro de notificaciones
12. Sitios, recursos e inspecciones

---

# Tecnologías

## Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS
* shadcn/ui

## Backend

* Supabase

## Base de datos

* PostgreSQL

## Infraestructura

* Vercel
* Cloudflare

---

# Estado actual

Actualmente el proyecto se encuentra en fase de análisis y diseño.

No existe código implementado.

No existe base de datos.

No existe infraestructura.

Toda la información disponible corresponde a la documentación funcional y técnica.

---

# Documentación

Toda la documentación del proyecto se encuentra en la carpeta `/docs`.

Documentos principales:

* PROJECT CONTEXT.md
* SYSTEM_ARCHITECTURE.md
* DATABASE_DESIGN.md
* AI CONTEXT.md
* DECISIONS.md
* TASKS.md
* CHANGELOG.md

---

# Filosofía de desarrollo

El proyecto será desarrollado mediante iteraciones pequeñas.

Antes de escribir código siempre deberá existir documentación.

La documentación es la fuente oficial de verdad.

Ninguna IA deberá asumir funcionalidades que no estén documentadas.

---

Roadmap

Fase 0 — Planeación

---

# Fase 0 — Planeación

Objetivo:

Definir completamente el proyecto antes de desarrollar.

Entregables:

* Documentación completa.
* Arquitectura.
* Base de datos.
* Convenciones.
* Diseño del proyecto.

---

# Fase 1 — Fundación

Objetivo:

Construir la infraestructura base.

Tareas:

* Crear proyecto Next.js.
* Configurar TypeScript.
* Configurar Tailwind.
* Configurar shadcn/ui.
* Configurar Git.
* Configurar Supabase.
* Configurar autenticación.
* Crear Layout principal.
* Crear navegación.
* Crear sistema de permisos.

Resultado:

Proyecto listo para comenzar módulos.

---

# Fase 2 — Modelo de datos

Objetivo:

Diseñar completamente la base de datos.

Incluye:

* Tablas.
* Relaciones.
* Índices.
* Restricciones.
* Políticas RLS.

Resultado:

Modelo de datos estable.

---

# Fase 3 — Desarrollo funcional

Cada módulo será desarrollado de forma independiente.

Orden previsto:

1. Empresas
2. Usuarios
3. Roles
4. Empleados
5. Cargos
6. Gestión documental
7. Actividades
8. Calendario
9. Hallazgos
10. Dashboard
11. Evaluaciones
12. Notificaciones
13. Sitios e inspecciones

---

# Fase 4 — Integración

Objetivo:

Conectar todos los módulos.

---

# Fase 5 — Pruebas

* Funcionales.
* Seguridad.
* Rendimiento.
* Usabilidad.

---

# Fase 6 — Producción

* Configuración del servidor.
* Despliegue.
* Monitoreo.
* Copias de seguridad.

---

# Regla del proyecto

Cada tarea deberá ser pequeña.

Antes de iniciar una nueva tarea deberán cumplirse:

* Código funcionando.
* Documentación actualizada.
* CHANGELOG actualizado.
* PROJECT_CONTEXT actualizado.

