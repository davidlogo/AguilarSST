# SYSTEM_ARCHITECTURE.md

# Arquitectura General

## Objetivo

Definir la arquitectura oficial del sistema para garantizar consistencia durante todo el desarrollo.

Este documento tiene prioridad sobre cualquier decisión técnica no documentada.

---

# Tipo de aplicación

Aplicación Web SaaS.

Arquitectura cliente-servidor.

Preparada para operación Multi-Tenant.

---

# Arquitectura tecnológica

Frontend

↓

Next.js

↓

React

↓

Supabase Client

↓

Supabase

↓

PostgreSQL

↓

Storage + Authentication

---

# Arquitectura lógica

El sistema estará dividido en módulos independientes.

Cada módulo tendrá:

* Interfaces
* Componentes
* Lógica de negocio
* Acceso a datos
* Validaciones
* Tipos
* Servicios

Los módulos no deberán depender directamente entre sí.

Toda comunicación deberá realizarse mediante servicios.

---

# Arquitectura por capas

Presentación

↓

Aplicación

↓

Servicios

↓

Persistencia

↓

Base de datos

---

# Principios

* Clean Architecture
* SOLID
* DRY
* KISS
* Componentes reutilizables
* Separación de responsabilidades

---

# Seguridad

* Autenticación mediante Supabase Auth.
* Contraseñas cifradas.
* Row Level Security (RLS).
* Control de permisos por roles.
* Validación de datos en cliente y servidor.

---

# Gestión documental

Todos los archivos serán almacenados mediante Supabase Storage.

El sistema nunca almacenará documentos dentro de la base de datos.

---

# Base de datos

Motor oficial:

PostgreSQL

Toda modificación deberá documentarse previamente.

---

# Convenciones

Código: Inglés.

Interfaz: Español.

Documentación: Español.

Base de datos: Inglés.

---

# Flujo de desarrollo

1. Documentar.
2. Diseñar.
3. Programar.
4. Probar.
5. Documentar nuevamente.

Nunca desarrollar funcionalidades directamente sin documentación previa.

---

# Regla principal

La arquitectura solo podrá modificarse mediante una decisión registrada en DECISIONS.md.
