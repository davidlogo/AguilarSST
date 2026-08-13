# Diseño Oficial de Base de Datos


# Objetivo

Este documento define el modelo oficial de datos del proyecto SG-SST Admin.

La base de datos constituye la fuente única de información del sistema.

Toda modificación deberá documentarse previamente y registrarse en DECISIONS.md.

---

# Motor de Base de Datos

* PostgreSQL
* Administrado mediante Supabase

---

# Principios de diseño

La base de datos deberá cumplir los siguientes principios:

* Normalización (mínimo 3FN)
* Integridad referencial
* Escalabilidad
* Multiempresa (Multi-Tenant)
* Auditoría
* Seguridad
* Alto rendimiento

---

# Convenciones

## Tablas

snake_case

Ejemplo

employees

job_positions

document_versions

---

## Columnas

snake_case

Ejemplo

created_at

updated_at

company_id

employee_id

---

## Claves primarias

Todas las tablas utilizarán:

UUID

Nunca IDs autoincrementales.

---

## Auditoría

Todas las tablas deberán incluir:

id

created_at

updated_at

created_by

updated_by

---

# Arquitectura del modelo de datos

La base de datos estará organizada por dominios.

No por pantallas.

---

# Dominio 1

Empresas

Tablas

companies

company_settings

company_locations

company_branding

---

# Dominio 2

Usuarios

Tablas

users

roles

permissions

role_permissions

user_roles

sessions

password_resets

notifications

---

# Dominio 3

Empleados

Tablas

employees

employee_documents

employee_social_security

employee_positions

employee_status_history

employee_risk_acknowledgements

tags

employee_tags

---

# Dominio 4

Cargos

Tablas

job_positions

job_functions

job_responsibilities

job_requirements

job_risks

---

# Dominio 5

Gestión documental

Tablas

document_types

documents

document_versions

document_status_history

document_reviews

document_categories

document_links

---

# Dominio 6

Actividades

Tablas

activity_types

activities

activity_audiences

activity_documents

activity_assignments

---

# Dominio 7

Calendario

Tablas

calendar_events

calendar_event_employees

calendar_event_tags

calendar_event_attendance

event_recurrences

event_notes

event_evidences

---

# Dominio 8

Hallazgos

Tablas

findings

finding_actions

finding_comments

finding_evidences

---

# Dominio 9

Evaluaciones

Tablas

quizzes

quiz_questions

quiz_options

quiz_assignments

quiz_attempts

quiz_answers

quiz_results

---

# Dominio 10

Notificaciones

Tablas

notifications

notification_templates

notification_logs

notification_reads

---

# Dominio 11

Sitios

Tablas

sites

site_members

site_assets

site_inspections

inspection_templates

inspection_items

inspection_results

inspection_tasks

---

# Dominio 12

Dashboard

No tendrá tablas propias.

Todos los indicadores serán calculados desde las demás tablas.

---

# Relaciones principales

Company

↓

Users

↓

Employees

↓

Job Positions

↓

Activities

↓

Calendar

↓

Evaluations

↓

Findings

↓

Dashboard

---

# Relación Multiempresa

Todas las tablas funcionales deberán contener:

company_id

Esto permitirá aislar completamente la información de cada empresa.

Ninguna consulta deberá devolver información de otra empresa.

---

# Autenticación

La autenticación será administrada por Supabase Auth.

La tabla users únicamente almacenará información adicional del usuario.

No almacenará contraseñas.

---

# Eliminación

Nunca se eliminará información crítica.

Se utilizará Soft Delete mediante:

deleted_at

deleted_by

Cuando aplique.

---

# Historial

Las entidades críticas deberán conservar historial.

Ejemplo:

Documentos

Versiones

Estados

Cambios de cargo

Hallazgos

Acciones

Evaluaciones

Notificaciones

---

# Integridad

Toda relación utilizará claves foráneas.

No existirán relaciones mediante texto libre.

---

# Índices

Deberán crearse índices para:

company_id

employee_id

user_id

status

created_at

updated_at

document_id

activity_id

quiz_id

finding_id

site_id

---

# Archivos

Los archivos nunca se almacenarán en la base de datos.

Se almacenarán en Supabase Storage.

La base de datos únicamente guardará:

nombre

ruta

tipo

peso

fecha

usuario

---

# Auditoría

Toda acción importante deberá registrarse.

Ejemplos:

Inicio de sesión

Cambio de contraseña

Cambio de cargo

Cambio de permisos

Cambio de documentos

Cambio de versiones

Aceptación de riesgos

Calificación de evaluaciones

Cierre de hallazgos

---

# Seguridad

Se utilizarán políticas RLS (Row Level Security).

Cada empresa únicamente podrá acceder a su propia información.

Los empleados solo podrán acceder a sus propios datos.

Los administradores podrán acceder a toda la información de su empresa.

---

# Estados

Siempre que una entidad tenga estados se utilizarán tablas de catálogo o ENUM oficiales.

Nunca texto libre.

---

# Catálogos

Existirán tablas de catálogo para:

Estados

Tipos de documento

Tipos de actividad

Tipos de hallazgo

Tipos de evaluación

Tipos de preguntas

Áreas

EPS

ARL

Fondos de pensión

Ciudades

Departamentos

Países

---

# Regla principal

Antes de crear cualquier tabla deberá verificarse que la entidad no exista ya dentro de otro dominio.

No se permitirá duplicar información.

Toda modificación del modelo deberá actualizar este documento antes de implementarse.
