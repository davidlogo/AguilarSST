# PROJECT_CONTEXT.md

# SG-SST Admin

**Versión del documento:** 1.0

**Última actualización:** 2026-08-13

---

# Estado del proyecto

Estado general:

🟢 Fase 1: Fundación Completada
🟡 Fase 2: Modelo de datos (En progreso)

Actualmente el proyecto cuenta con:

- Proyecto Next.js configurado.
- Frontend base (Layout, Sidebar, Header).
- Autenticación implementada con Supabase Auth.
- Backend y base de datos con Supabase configurado.
- Infraestructura de UI (shadcn/ui, Tailwind).

No existe autenticación.

No existe infraestructura.

No existe repositorio con funcionalidades implementadas.

Toda la información disponible corresponde únicamente a la documentación funcional del sistema.

---

# Objetivo del proyecto

Desarrollar una plataforma web SaaS para administrar el Sistema de Gestión de Seguridad y Salud en el Trabajo (SG-SST) conforme a la Resolución 0312 de 2019 de Colombia.

El sistema deberá permitir administrar empleados, documentación, actividades, evaluaciones, inspecciones, hallazgos e indicadores desde una única plataforma moderna.

El sistema será diseñado para crecer hacia una solución multiempresa (multi-tenant).

---

# Tecnologías oficiales

Estas tecnologías fueron seleccionadas para todo el proyecto.

Frontend

- Next.js
- React
- TypeScript
- TailwindCSS
- shadcn/ui

Backend

- Supabase

Base de datos

- PostgreSQL

Autenticación

- Supabase Auth

Archivos

- Supabase Storage

Validación

- Zod

Formularios

- React Hook Form

Consultas

- TanStack Query

Calendario

- FullCalendar

Gráficas

- Recharts

Hosting

- Vercel

DNS

- Cloudflare

Control de versiones

- Git
- GitHub

Editor

- Antigravity

---

# Principios del proyecto

El proyecto será desarrollado siguiendo:

- Clean Architecture
- SOLID
- DRY
- KISS

Todo el código deberá ser:

- escalable
- reutilizable
- modular
- mantenible
- documentado

---

# Metodología de desarrollo

El proyecto será desarrollado completamente con ayuda de Inteligencia Artificial.

La IA NO debe desarrollar módulos completos.

Todo desarrollo deberá dividirse en tareas pequeñas.

Ejemplo:

❌ Crear módulo de empleados.

✔ Crear tabla empleados.

✔ Crear formulario empleados.

✔ Crear listado empleados.

✔ Crear validaciones.

✔ Crear CRUD.

---

# Fuente oficial de requisitos

La documentación funcional del proyecto será la única fuente de verdad.

La IA nunca deberá inventar funcionalidades que no estén documentadas.

Si encuentra inconsistencias deberá detenerse y solicitarlas.

---

# Convenciones

Todo el código deberá escribirse en inglés.

Toda la interfaz será en español.

Toda la documentación será en español.

Los nombres de tablas serán en inglés.

Los nombres de variables serán en inglés.

Los comentarios serán únicamente cuando aporten valor.

---

# Estructura prevista

El sistema estará compuesto por los siguientes módulos.

1. Acceso al sistema
2. Dashboard
3. Calendario
4. Actividades
5. Gestión documental
6. Empleados
7. Evaluaciones
8. Hallazgos / Notificaciones
9. Inspecciones
10. Configuración

---

Antes de escribir código deberá realizarse el siguiente orden:

1. Definir arquitectura.

2. Diseñar base de datos.

3. Definir estructura del proyecto.

4. Configurar Next.js.

5. Configurar Supabase.

6. Configurar autenticación.

7. Crear layout base.

8. Crear sistema de navegación.

Solo después de completar estos pasos podrán iniciarse los módulos funcionales.

---

# Riesgos conocidos

Actualmente no existen riesgos técnicos debido a que el desarrollo aún no inicia.

El principal riesgo del proyecto es modificar la arquitectura una vez iniciado el desarrollo.

Por esta razón todas las decisiones importantes deberán quedar documentadas antes de comenzar a programar.

---

# Notas para la IA

Este documento representa el estado actual del proyecto.

Debe actualizarse al finalizar cada sesión de trabajo.

Antes de realizar cualquier cambio la IA debe leer completamente:

README.md
AI CONTEXT.md
PROJECT CONTEXT.md
DECISIONS.md
CHANGELOG.md

Si existe contradicción entre documentos deberá detener el desarrollo y solicitar aclaración.

Nunca asumir requisitos no documentados.
Nunca modificar decisiones arquitectónicas sin aprobación
Nunca eliminar funcionalidades existentes.
Siempre proponer la tarea más pequeña posible.
Nunca inventes tablas.
Nunca modifiques la base de datos sin actualizar la documentación.
Nunca elimines funcionalidades existentes.
Todo componente debe ser reutilizable.
Usar TypeScript estricto.
No usar any.
Todo formulario debe usar React Hook Form.
Toda validación debe usar Zod.
Todo acceso a datos debe pasar por Supabase.
No instalar librerías innecesarias.
Antes de escribir código revisar la documentación.