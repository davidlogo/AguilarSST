## **Alcance Funcional del Sistema SG-SST Admin** 

**Versión:** 1.0 

**Fecha:** Abril 2026 

## **Introducción** 

El **SG-SST Admin** es una plataforma web que permite administrar de forma organizada y centralizada el Sistema de Gestión de Seguridad y Salud en el Trabajo de una empresa, en cumplimiento con la normativa colombiana vigente (Resolución 0312 de 2019). Este documento describe **qué incluye** el sistema, **cómo funcionará** desde la perspectiva de quien lo usa y **cuáles son sus limitaciones** , de manera que el cliente pueda evaluar y aprobar el desarrollo propuesto. 

**Nota:** El sistema se entrega por módulos. Cada módulo descrito en este documento será desarrollado de forma independiente y progresiva. Este documento se actualizará conforme se incorporen nuevos módulos al alcance. 

## **Módulo 1: Acceso al Sistema — Cuentas, Roles y Permisos** 

## **Descripción general** 

Este módulo controla **quién puede entrar al sistema y qué puede hacer dentro de él** . Cada persona que acceda a la plataforma tiene una cuenta con correo, contraseña y un rol asignado que determina exactamente qué puede ver, modificar o gestionar. 

**¿En qué se diferencia del Módulo 3 (Registro de Empleados)?** Este módulo gestiona la _identidad digital_ de quienes operan la plataforma. El Módulo 3 gestiona el _expediente laboral SST_ de cada trabajador: su cargo, nivel de riesgo, EPS, ARL y demás datos requeridos por la norma. Un trabajador puede estar registrado en el expediente laboral para recibir actividades y evaluaciones **sin necesidad de tener una cuenta de acceso al sistema** . Ambos módulos son independientes y se complementan. 

## **Funcionalidades incluidas** 

## **Roles del sistema** 

El sistema contempla dos roles de usuario: 


## **2. Administrador**

- Tiene control total sobre el sistema y modulos de su empresa. 
- Puede crear, editar y desactivar cuentas de usuario.
- Puede asignar o cambiar el rol de cualquier usuario.
- Accede a toda la información de todos los módulos sin restricciones. 
- Es el responsable de configurar el sistema y gestionar la estructura organizacional dentro de la plataforma.
- Puede visualizar reportes, indicadores y registros de todos los empleados. 

## *3. Empleado** 

- Tiene acceso limitado a tareas específicas que le sean asignadas. 
- Puede consultar información relevante a su cargo y sus propias actividades. 
- Puede responder evaluaciones y encuestas que le sean asignadas. 
- Puede visualizar documentos que hayan sido compartidos con su perfil. 
- No puede crear, modificar ni eliminar cuentas de otros usuarios. 
- No puede acceder a información de otros empleados ni a configuraciones del sistema. 

## **Gestión de cuentas** 

- **Creación de usuarios:** El Administrador puede registrar nuevos usuarios ingresando nombre completo, correo electrónico, cargo y rol asignado. 

- **Edición de usuarios:** El Administrador puede actualizar la información de cualquier cuenta (nombre, correo, cargo, rol). 

- **Desactivación de usuarios:** Cuando un empleado deja la empresa o cambia de funciones, el Administrador puede desactivar su cuenta sin eliminar el historial asociado. 

- **Reactivación de usuarios:** Las cuentas desactivadas pueden reactivarse si el empleado vuelve a requerir acceso. 

- **Restablecimiento de contraseña:** El Administrador puede iniciar el proceso de restablecimiento de contraseña para cualquier usuario. El usuario también puede solicitar el restablecimiento por su cuenta desde la pantalla de inicio de sesión. 

## **Inicio de sesión** 

- Cada usuario accede al sistema con su correo electrónico y una contraseña personal. 

- Al ingresar, el sistema lo dirige automáticamente a la vista que corresponde a su rol: ○ El **Administrador** ve el panel de administración completo. 

   - El **Empleado** ve únicamente su panel personal con las tareas y documentos que le corresponden. 

- Si un usuario intenta acceder a una sección que no le corresponde, el sistema lo redirige a su vista autorizada. 

## **Notificación de riesgos y acuse de recibo digital** 

La normativa colombiana exige que el empleador informe a cada trabajador los riesgos propios de su cargo, y que quede constancia de que el trabajador fue notificado y que leyó dicha información. El sistema implementa este requisito mediante un mecanismo de **acuse de recibo digital** que funciona de la siguiente manera: 

- Cuando el Administrador crea la cuenta de un nuevo empleado y le asigna un cargo, el sistema genera automáticamente una notificación con la descripción de los riesgos asociados a ese cargo. 

- La próxima vez que el empleado inicia sesión, el sistema le presenta la notificación de riesgos de forma obligatoria: el empleado debe leer el contenido y hacer clic en **“He leído y entendido esta información”** para poder continuar usando el sistema. 

- Esta aceptación queda registrada con la fecha, la hora y el usuario que la realizó, generando así un soporte digital con validez probatoria equivalente a la firma de enterado en papel. 

- Si el cargo del empleado cambia y el nuevo cargo tiene riesgos diferentes, el sistema genera automáticamente una nueva notificación que el empleado debe aceptar. 

- El Administrador puede consultar en cualquier momento el historial de notificaciones de cada empleado: qué documentos fueron enviados, cuáles fueron leídos y aceptados, y cuáles están pendientes. 

- Los empleados con notificaciones pendientes de aceptación aparecen resaltados en el panel del Administrador para facilitar el seguimiento. 

Este registro digital reemplaza el formato físico de “notificación de riesgos firmada” y permite demostrarlo ante una inspección del Ministerio de Trabajo o de la ARL sin necesidad de buscar documentos en papel. 

## **Seguridad y control de acceso** 

- Las contraseñas se almacenan de forma segura (cifradas, nunca en texto legible). 

- Cada acción dentro del sistema queda asociada al usuario que la realizó, lo que permite trazabilidad y auditoría. 

- Las sesiones inactivas se cierran automáticamente después de un periodo de inactividad (10 minutos) para proteger la información, se preguntará al usuario si continua en línea o no durante 20 segundos antes de cerrar la sesión. 

## **Módulo 2: Gestión Documental** 

## **Descripción general** 

Este módulo centraliza todos los documentos del SG-SST en un único repositorio digital organizado y controlado. Reemplaza el manejo disperso en carpetas físicas, correos y hojas de cálculo por un sistema donde cada documento tiene un código único, un estado claro, un historial de versiones y una clasificación normativa. La Resolución 0312 de 2019 exige que toda la documentación del sistema de gestión esté controlada, vigente y disponible para consulta; este módulo cumple ese requisito de forma directa. 

## **Funcionalidades incluidas** 

## **Tipos de documento** 

El sistema clasifica los documentos en categorías predefinidas, cada una con un prefijo de código que se asigna automáticamente: 

|**Tipo**|**Prefijo del código**|
|---|---|
|Política|POL|
|Procedimiento|PRO|
|Formato|FOR|
|Matriz|MAT|
|Plan|PLA|
|Acta|ACT|
|Documento Externo|EXT|



Adicionalmente, el Administrador puede crear tipos personalizados si la empresa maneja categorías propias, definiendo el nombre y un prefijo de tres letras. Los tipos personalizados pueden eliminarse mientras no tengan documentos asociados. 

## **Codificación automática** 

Al crear un nuevo documento, el sistema genera automáticamente un código único con el formato `SST-[PREFIJO]-001` , incrementando el número de forma correlativa por cada tipo. Por ejemplo, el tercer procedimiento registrado recibirá el código `SST-PRO-003` . El código puede modificarse una vez creado por el administrador, debe quedar historial de dicho cambio 

## **Ciclo de vida del documento (flujo de estados)** 

Cada documento recorre un flujo de estados controlado que garantiza que solo los documentos aprobados y vigentes sean utilizados en la operación: 

Borrador → En revisión → Aprobado → Vigente → Obsoleto 

- **Borrador:** El documento fue creado pero aún está en edición. 

- **En revisión:** El documento fue enviado para ser revisado por el responsable designado. 

- **Aprobado:** El documento fue revisado y aprobado, pero aún no está en uso oficial. 

- **Vigente:** El documento fue socializado y está en uso activo dentro del SG-SST. 

- **Obsoleto:** El documento fue reemplazado o retirado. No se puede reactivar. 

Las transiciones entre estados son lineales y controladas: no es posible saltar pasos ni retroceder arbitrariamente (solo se puede devolver de “En revisión” a “Borrador” en caso de correcciones). 

## **Control de versiones** 

Cuando un documento necesita ser actualizado, se carga una nueva versión del archivo sin perder el historial anterior. El sistema conserva todas las versiones previas con su fecha de carga, el responsable y el archivo original. Cada versión queda disponible para descarga individual. Si se sube una nueva versión sobre un documento ya Aprobado o Vigente, el estado regresa automáticamente a Borrador para reiniciar el flujo de aprobación. 

## **Clasificación PHVA y vinculación normativa** 

Cada documento puede clasificarse dentro de una de las cuatro fases del ciclo PHVA (Planear, Hacer, Verificar, Actuar) y vincularse a uno o varios estándares específicos de la Resolución 0312 de 2019. Esta clasificación facilita la organización por fase y permite demostrar ante una auditoría qué documentos soportan cada ítem normativo. 

## **Información de responsables** 

Cada documento registra las personas responsables de su ciclo de vida: 

- **Elaboró:** quien creó el documento. 

- **Revisó:** quien realizó la revisión técnica. 

- **Aprobó:** quien dio el visto bueno final. 

## **Adjuntos y vista previa** 

A cada documento puede adjuntarse un archivo en formato PDF, Word, Excel o imagen (JPEG, PNG). El sistema muestra una vista previa del archivo directamente en pantalla y permite descargarlo. El tamaño máximo por archivo es de 2 MB. 

## **Ficha del documento** 

Cada documento tiene una vista de detalle (ficha) que consolida toda su información: código, título, tipo, estado actual, versión vigente, clasificación PHVA, estándares de la Res. 0312 vinculados, responsables y archivo adjunto. 

## **Búsqueda y filtros** 

La lista de documentos puede filtrarse por tipo, estado y fase PHVA para localizar rápidamente cualquier documento. 

## **Módulo 3: Registro y Gestión de Empleados** 

## **Descripción general** 

Este módulo centraliza el **expediente laboral SST** de todos los trabajadores vinculados a la empresa: sus datos personales, información de contrato, cargo, nivel de riesgo, seguridad social y perfil sociodemográfico. Es el padrón de trabajadores sobre el que opera todo el sistema de gestión. 

**¿En qué se diferencia del Módulo 1 (Cuentas y Acceso)?** El Módulo 1 gestiona quién puede _entrar al sistema con usuario y contraseña_ . Este módulo gestiona el _registro SST de cada trabajador_ , independientemente de si esa persona usa la plataforma o no. Un operario de campo, por ejemplo, puede estar registrado aquí para recibir actividades y evaluaciones sin tener nunca una cuenta de acceso. La norma exige que el SG-SST cubra a todos los trabajadores: este módulo es quien garantiza ese cumplimiento. 

Es la base sobre la que operan todos los demás módulos operativos: las actividades se programan para grupos de empleados, las evaluaciones se asignan a personas específicas, y los indicadores del dashboard dependen de tener el registro de trabajadores actualizado. La Resolución 0312 de 2019 exige que el SG-SST aplique a todos los trabajadores sin importar su tipo de vinculación. 

## **Funcionalidades incluidas** 

## **Registro de empleados** 

El Administrador puede crear el perfil de cada trabajador con la siguiente información: 

## _Datos de identificación:_ 

- Nombre completo 

- Tipo de documento (Cédula de ciudadanía, Cédula de extranjería, Pasaporte o NIT) 

- ● Número de documento 

- Fecha de nacimiento 

- Sexo (Masculino, Femenino, Otro) 

- Estado civil (Soltero/a, Casado/a, Unión libre, Divorciado/a, Viudo/a) 

- Nivel educativo (Sin escolaridad, Primaria, Bachillerato, Técnico/Tecnólogo, Universitario, Posgrado) 

- Estrato socioeconómico (1 al 6) 

## _Datos laborales:_ 

- Cargo asignado (vinculado al catálogo de cargos del sistema) 

- Área o dependencia 

- Tipo de vinculación: Directo, Contratista o Temporal 

- Fecha de ingreso 

- Correo electrónico 

## _Seguridad social:_ 

- EPS 

- ARL 

- Fondo de pensiones 

## **Estado del empleado** 

Cada empleado puede estar en uno de dos estados: 

- **Activo:** trabajador vinculado actualmente a la empresa. 

- **Retirado:** trabajador que ya no pertenece a la empresa. El sistema registra automáticamente la fecha de retiro. El perfil y todo su historial (evaluaciones, asistencias, actividades) se conservan para efectos de trazabilidad y auditoría. 

El retiro no elimina al empleado del sistema; únicamente cambia su estado y lo excluye de las actividades futuras. 

## **Búsqueda y filtros** 

La lista de empleados puede filtrarse y buscarse por: 

- Nombre o número de documento (búsqueda libre) 

- Cargo asignado 

- Tipo de vinculación 

- Estado (Activo / Retirado) 

Por defecto, la vista muestra únicamente los empleados activos. 

## **Historial de evaluaciones del empleado** 

Desde el perfil de cada empleado es posible consultar todas las evaluaciones (quizzes) que le han sido asignadas, con su estado actual (pendiente, en progreso, completada o vencida), puntaje obtenido y resultado (aprobado o reprobado). 

## **Vinculación al cargo y nivel de riesgo** 

Al asignar un cargo al empleado, el sistema hereda automáticamente el nivel de riesgo laboral definido en ese cargo (niveles del I al V según la clasificación de la ARL), lo cual es visible en el perfil del empleado y utilizado por otros módulos para focalizar actividades y evaluaciones. 

## **Módulo 4: Cargos, Perfiles de Puesto y Manual de Funciones** 

## **Descripción general** 

Este módulo permite definir y administrar los cargos que existen dentro de la empresa, junto con su manual de funciones y responsabilidades. Cada cargo queda documentado con su área organizacional, nivel de riesgo laboral, requisitos de idoneidad y las funciones y responsabilidades específicas que corresponden a quienes lo ocupan — incluyendo sus responsabilidades frente al SG-SST. 

Los cargos son el punto de conexión entre los trabajadores y las actividades del sistema de gestión: al asignar un cargo a un empleado, el sistema hereda automáticamente el nivel de riesgo correspondiente, lo que permite focalizar correctamente las capacitaciones, inspecciones y evaluaciones hacia quienes las necesitan. 

El Decreto 1072 de 2015 (art. 2.2.4.6.15) y la Resolución 0312 de 2019 exigen que las responsabilidades del SG-SST estén definidas y documentadas por cargo, y que los trabajadores sean informados de ellas. Este módulo provee esa estructura de forma organizada y consultable. 

## **Funcionalidades incluidas** 

## **Información básica del cargo** 

El Administrador puede registrar cada cargo con: 

- **Nombre del cargo** (requerido): por ejemplo, Operario de producción, Coordinador de SST, Auxiliar administrativo. 

- **Área o dependencia** : agrupación organizacional a la que pertenece el cargo (Producción, Administrativa, Comercial, etc.). 

- **Nivel de riesgo ARL** : clasificación del riesgo laboral del cargo según la Administradora de Riesgos Laborales, con cinco niveles posibles: 

|**Nivel**|**Descripción orientativa**|
|---|---|
|Clase I|Riesgo mínimo — cargos administrativos y financieros|
|Clase II|Riesgo bajo — comercio, talleres|
|Clase III|Riesgo medio — electricidad, manufactura|
|Clase IV|Riesgo alto — construcción, transporte|
|Clase V|Riesgo máximo — minería, explosivos|



El nivel de riesgo es opcional y puede dejarse como “Sin definir” si aún no ha sido determinado por la ARL. 

## **Manual de funciones y responsabilidades** 

Dentro de cada cargo puede construirse(a traves de formulario de texto libre) y/o cargarse (pdf) un manual de funciones estructurado con los siguientes componentes: 

- **Objetivo del cargo** : descripción general del propósito del cargo dentro de la organización. ¿Para qué existe este cargo? 

- **Funciones principales** : listado de las tareas y actividades que debe realizar quien ocupa el cargo en su día a día. 

- **Responsabilidades frente al SG-SST** : responsabilidades específicas del cargo en materia de seguridad y salud en el trabajo (por ejemplo: reportar incidentes, usar EPP, participar en simulacros, asistir a capacitaciones, cumplir los procedimientos de seguridad). Este campo es clave para demostrar ante una auditoría que cada trabajador conoce y asumió sus obligaciones en SST. 

- **Requisitos de idoneidad del cargo** : lo que debe cumplir una persona para poder ocupar el cargo: 

- Nivel educativo mínimo requerido 

- Experiencia mínima requerida 

- Certificaciones, licencias o habilitaciones necesarias 

- Competencias o habilidades requeridas 

Este manual queda vinculado al cargo y puede ser consultado por el Administrador en cualquier momento. Además, sirve como soporte documental ante inspecciones del Ministerio de Trabajo o auditorías del SG-SST, y como base para la notificación de riesgos que recibe cada empleado al ingresar (Módulo 1). 

## **Listado y búsqueda de cargos** 

La pantalla principal muestra todos los cargos registrados con su nombre, área, nivel de riesgo y la cantidad de empleados activos vinculados a cada uno. Puede buscarse por nombre o área directamente desde la tabla. 

## **Conteo de empleados por cargo** 

Cada cargo muestra en tiempo real cuántos empleados activos están asignados a él. Esta información es visible en la tabla de cargos y es utilizada por el sistema para las reglas de actividades y evaluaciones. 

## **Eliminación de cargos** 

Un cargo puede eliminarse únicamente si no tiene empleados activos asignados. Si el cargo tiene trabajadores vinculados, el sistema bloquea la eliminación y muestra cuántos empleados deben ser reasignados primero. Esto evita inconsistencias en los datos del SG-SST. 

## **Módulo 5: Configuración de la Empresa** 

## **Descripción general** 

Este módulo permite registrar y mantener actualizada la información institucional de la empresa dentro del sistema. Los datos ingresados aquí son la identidad del SG-SST: aparecen en los documentos generados, en los encabezados de las fichas documentales y son el punto de referencia legal para todo el contenido de la plataforma. 

La Resolución 0312 de 2019 exige que el SG-SST esté formalmente vinculado a una razón social con NIT y representante legal identificados. Este módulo provee ese registro base y permite mantenerlo actualizado en todo momento. 

## **Funcionalidades incluidas** 

## **Identificación legal** 

Información oficial de la empresa ante las entidades de control: 

- Razón social (nombre legal de la empresa) 

- Nombre comercial (opcional) 

- Número de identificación tributaria (NIT, CC o CE según corresponda) 

- Tipo de documento de identificación 

- Nombre del representante legal 

- Número de documento del representante legal 

- Fecha de constitución de la empresa (opcional) 

- Actividad económica (opcional) 

## **Información de contacto** 

- Correo electrónico corporativo 

- Teléfono fijo 

- Teléfono móvil (opcional) 

- Sitio web (opcional) 

## **Ubicación** 

- Dirección de la sede principal 

- Ciudad 

- Departamento 

- País 

- Código postal (opcional) 

## **Identidad visual (Branding)** 

Permite personalizar la apariencia de los documentos y la interfaz con la identidad corporativa de la empresa: 

- Logo principal (formato JPG, PNG, SVG o WEBP, máximo 2 MB) 

- Logo reducido para uso en encabezados o documentos compactos (opcional) 

- Color primario corporativo 

- Color secundario corporativo 

El logo de la empresa aparece automáticamente en las fichas de documentos y en los encabezados generados por el sistema, evitando que el Administrador deba agregarlo manualmente cada vez. 

## **Guardado y validación** 

Antes de guardar, el sistema valida que todos los campos obligatorios estén completos. Si alguno falta, señala directamente cuál es el campo que requiere información. Los cambios se 

guardan con un solo clic en el botón “Guardar” y quedan disponibles de inmediato en todo el sistema. 

## **Acceso al módulo** 

- El **usuario Empresa** accede a la configuración de su propia empresa y puede editarla en cualquier momento. 

- El acceso está restringido: un usuario solo puede ver y editar la configuración de la empresa a la que pertenece. 

## **Módulo 6: Catálogo de Actividades** 

## **Descripción general** 

Este módulo es la biblioteca de todas las actividades de Seguridad y Salud en el Trabajo que la empresa puede programar. Antes de agendar una capacitación, inspección, simulacro u otro evento en el calendario, debe existir como una actividad definida en este catálogo, con su tipo, duración, público objetivo y documentos de soporte vinculados. 

Esto permite reutilizar la misma definición año tras año, mantener consistencia en la programación y garantizar que cada actividad quede correctamente clasificada para el seguimiento normativo. 

## **Funcionalidades incluidas** 

## **Tipos de actividad** 

El sistema trae predefinidos los tipos de actividad más comunes del SG-SST: 

Tipo predefinido 

Capacitación 

Inspección 

Socialización 

Simulacro 

Reunión COPASST / Vigía 

Examen médico 

Inducción 

Adicionalmente, el Administrador puede crear tipos personalizados si la empresa maneja categorías propias. Los tipos personalizados pueden eliminarse siempre que no tengan actividades asociadas. 

## **Creación y edición de actividades** 

Cada actividad se registra con: 

- **Nombre** (requerido) 

- **Tipo de actividad** (requerido, del catálogo predefinido o personalizado) 

- **Duración estimada** en minutos (opcional) 

- **Responsable** de la actividad (texto libre, opcional) 

- **Descripción** del contenido o propósito (opcional) 

- **Público objetivo:** a quién va dirigida la actividad: 

   - Todos los empleados de la empresa 

   - Por cargo específico (se seleccionan uno o más cargos) 

   - Por área organizacional 

- **Documentos de soporte vinculados:** se pueden asociar documentos del módulo de Gestión Documental como material de referencia o soporte de la actividad. 

## **Estado de la actividad** 

Cada actividad puede estar **Activa** o **Inactiva** . Solo las actividades activas están disponibles para ser programadas en el calendario. El estado puede cambiarse en cualquier momento desde el detalle de la actividad. 

## **Listado y filtros** 

La lista de actividades puede filtrarse por tipo y por público objetivo, y se ordena mostrando las más recientemente actualizadas primero. 

## **Módulo 7: Programación y Calendario de Actividades** 

## **Descripción general** 

Este módulo transforma el catálogo de actividades en un plan de trabajo ejecutable. Permite agendar cada actividad en fechas concretas, definir su frecuencia de repetición y registrar la ejecución con asistencia y evidencias. Es el corazón operativo del SG-SST: aquí se construye el cronograma anual que exige la Resolución 0312 de 2019 y se lleva el seguimiento de su cumplimiento. 

## **Funcionalidades incluidas** 

## **Tres tipos de programación** 

Cada actividad puede programarse de tres maneras distintas: 

- **Fecha puntual:** la actividad ocurre en una fecha específica (ideal para eventos únicos o extraordinarios). 

- **Periódica:** la actividad se repite con una frecuencia definida a partir de una fecha de inicio. Las frecuencias disponibles son: mensual, bimestral, trimestral, semestral y anual. El sistema genera automáticamente todas las ocurrencias en el calendario. 

- **Al ingreso (inducción):** la actividad se programa para ser ejecutada cuando se vincula un nuevo empleado que pertenece a cierto cargo. Garantiza que los trabajadores reciban la inducción de seguridad desde el primer día. 

## **Vista de calendario** 

El sistema muestra todas las actividades programadas en un calendario interactivo con vistas mensual y semanal. Cada evento se muestra con un color que indica su estado: 

- **Programada:** la actividad está agendada y aún no se ha ejecutado. 

- **Realizada:** la actividad fue ejecutada y registrada. 

- **Cancelada:** la actividad fue cancelada. 

- **Vencida:** la actividad tenía fecha definida, ya pasó y no fue ejecutada ni cancelada (indicador de alerta). 

## **Audiencia de la programación** 

Al programar una actividad, puede definirse o ajustarse el público objetivo de esa programación específica: 

- Todos los empleados activos 

- Por cargo (uno o varios cargos) 

- Por área organizacional 

- Por empleado específico (selección individual) 

## **Registro de ejecución** 

Cuando una actividad se lleva a cabo, el Administrador registra su ejecución con: 

- Fecha real de ejecución 

- Lista de asistencia: se muestra la nómina de empleados esperados y se marca quiénes asistieron efectivamente. 

- Notas de ejecución (observaciones, incidencias, etc.) 

- Documentos de evidencia (actas, fotografías, formatos firmados) vinculados desde el módulo documental. 

## **Cancelación de actividades** 

Una actividad programada puede cancelarse en cualquier momento, quedando registrada como tal en el calendario y en los indicadores de cumplimiento. 

## **Indicador de actividades de inducción pendientes** 

El sistema muestra un aviso cuando existen actividades de inducción programadas que aún no han sido ejecutadas para empleados recién ingresados. 

## **Módulo 8: Planes de Acción y Hallazgos** 

## **Descripción general** 

Este módulo permite registrar, hacer seguimiento y cerrar los hallazgos identificados durante la operación del SG-SST: no conformidades, observaciones, oportunidades de mejora y riesgos detectados. A cada hallazgo se le asignan acciones correctivas con responsable y fecha límite, y el sistema detecta automáticamente cuándo una acción se vence sin haber sido completada. 

Es el componente “Actuar” del ciclo PHVA: sin este módulo no hay trazabilidad de las correcciones y el sistema no puede demostrar ante una auditoría que los problemas identificados fueron atendidos. 

## **Funcionalidades incluidas** 

## **Tipos de hallazgo** 

|**Tipo**|**Cuándo se usa**|
|---|---|
|No conformidad|Incumplimiento de un requisito normativo o del propio<br>sistema|
|Observación|Situación que no incumple pero que debe monitorearse|
|Mejora|Oportunidad para mejorar un proceso o condición|
|Riesgo|Peligro identificado que puede materializarse|



## **Origen del hallazgo** 

El sistema registra de dónde proviene cada hallazgo: 

- Inspección 

- Auditoría 

- Incidente 

- Actividad programada (puede vincularse directamente a una actividad del calendario) 

- Otro 

## **Registro de hallazgos** 

Cada hallazgo se registra con: 

- Título y descripción detallada 

- Tipo y origen 

- Referencia al origen específico (nombre de la inspección, actividad, etc.) 

- Área donde se identificó 

- Persona que lo identificó 

- Fecha de identificación 

## **Acciones correctivas** 

Dentro de cada hallazgo pueden registrarse una o varias acciones correctivas, cada una con: 

- Descripción de la acción a tomar 

- Responsable de ejecutarla 

- Fecha límite de cumplimiento 

- Estado: Abierto, En progreso, Realizada 

El sistema detecta automáticamente cuando una acción supera su fecha límite sin ser completada y la marca como **Vencida** , generando una alerta visible en el panel principal del sistema. 

## **Estado del hallazgo** 

El estado del hallazgo se calcula automáticamente según el avance de sus acciones: 

- **Abierto:** ninguna acción ha sido iniciada. 

- **En progreso:** al menos una acción está en progreso o completada. 

- **Cerrado:** el Administrador cierra manualmente el hallazgo registrando las notas de cierre. Un hallazgo cerrado no puede reactivarse. 

## **Vinculación con actividades del calendario** 

Cuando el origen del hallazgo es una actividad, el sistema permite seleccionarla directamente desde el listado de actividades programadas, vinculando el hallazgo a su contexto de origen. 

## **Filtros** 

La lista de hallazgos puede filtrarse por estado (abierto, en progreso, cerrado) y por tipo (no conformidad, observación, mejora, riesgo). 

## **Módulo 9: Indicadores y Panel de Control (Dashboard)** 

## **Descripción general** 

El panel de control es la vista principal del sistema para el usuario Empresa. Muestra en una sola pantalla los indicadores clave del SG-SST calculados automáticamente a partir de los datos registrados en todos los módulos. Permite a la dirección conocer el estado del sistema en tiempo real, sin necesidad de revisar módulo por módulo ni hacer cálculos manuales. 

La Resolución 0312 de 2019 exige la medición de la eficacia del SG-SST. Este módulo provee esa medición de forma continua y actualizada. 

## **Funcionalidades incluidas** 

## **Indicadores principales (tarjetas resumen)** 

|**Indicador**|**Qué mide**|
|---|---|
|Total de empleados<br>activos|Número de trabajadores activos registrados en el sistema|
|Cumplimiento del plan<br>anual|Porcentaje de actividades realizadas sobre el total de<br>actividades no canceladas|
|Hallazgos abiertos|Suma de hallazgos en estado Abierto o En progreso|
|Evaluaciones pendientes|Suma de evaluaciones en estado Pendiente o En curso|



Cada tarjeta usa un color de alerta para señalar el nivel de atención requerido: 

- **Verde:** situación favorable (cumplimiento ≥ 80%, sin hallazgos abiertos). 

- **Amarillo:** atención requerida (cumplimiento entre 50% y 79%, evaluaciones pendientes). 

- **Rojo:** situación crítica (cumplimiento < 50%, acciones correctivas vencidas). 

## **Resumen de la programación anual** 

- Barra de progreso visual del porcentaje de cumplimiento del plan. 

- Contadores de actividades: realizadas, programadas, vencidas y canceladas. 

- Lista de las actividades más próximas a vencerse sin ejecutar. 

## **Resumen de hallazgos y planes de acción** 

- Gráfico de distribución de hallazgos por estado (Abierto, En progreso, Cerrado). 

- Gráfico de distribución de hallazgos por tipo (No conformidad, Observación, Mejora, Riesgo). 

- Lista de las acciones correctivas vencidas más urgentes con su fecha límite. 

## **Resumen de evaluaciones** 

- Tasa de aprobación de evaluaciones completadas (porcentaje de empleados que aprobaron). 

- Distribución de intentos por estado: pendiente, en curso, completado, expirado. 

- Lista de empleados que aún no han sido evaluados en ninguna evaluación activa. 

## **Navegación directa** 

Cada sección del dashboard incluye accesos directos al módulo correspondiente, facilitando pasar del indicador al detalle con un solo clic. 

## **Módulo 10: Evaluaciones y Envío a Empleados** 

## **Descripción general** 

Este módulo permite crear evaluaciones de conocimiento, asignarlas a empleados específicos y hacer seguimiento de los resultados. Cierra el ciclo de verificación que exige la norma: no basta con ejecutar una capacitación, hay que demostrar que los trabajadores comprendieron el contenido. 

El módulo opera en dos niveles: uno **administrativo** (crear evaluaciones, asignar empleados, revisar resultados) y uno **de notificación** (generar y compartir un enlace único por empleado para que responda la evaluación sin necesidad de tener cuenta en el sistema). 

## **Funcionalidades incluidas** 

## **Creación y edición de evaluaciones** 

El Administrador puede crear evaluaciones con los siguientes elementos: 

- **Título** (requerido) y **descripción** opcional. 

- **Vinculación a una actividad** del catálogo: permite asociar la evaluación a la capacitación, inducción u otra actividad que evaluó. 

- **Porcentaje de aprobación:** el puntaje mínimo que el empleado debe alcanzar para aprobar (por ejemplo, 70%). 

- **Límite de tiempo:** tiempo máximo en minutos para completar la evaluación. Opcional; si se define, el sistema muestra un contador regresivo al empleado y envía la evaluación automáticamente cuando el tiempo se agota. 

- **Configuración de reintentos:** si se permite que el empleado vuelva a intentar la evaluación y cuántas veces como máximo. 

- **Estado activo/inactivo:** solo las evaluaciones activas pueden ser asignadas a empleados. 

## **Tipos de pregunta** 

Cada evaluación puede incluir preguntas de cuatro tipos: 

|**Tipo**|**Descripción**|
|---|---|
|Selección múltiple|Una sola respuesta correcta entre varias opciones|
|Selección múltiple (varias<br>correctas)|El empleado debe seleccionar todas las opciones<br>correctas|
|Verdadero / Falso|El empleado indica si el enunciado es verdadero o falso|
|Texto libre|El empleado escribe su respuesta; requiere calificación<br>manual|



Las preguntas pueden incluir imágenes de apoyo, y cada pregunta tiene un puntaje asignado. 

## **Mecanismo de envío y notificación (enlace único por empleado)** 

Este es el componente central del módulo de notificaciones. El proceso funciona así: 

1. El Administrador selecciona la evaluación y hace clic en **“Enviar a empleados”** . 

2. El sistema muestra la lista de empleados activos. Se seleccionan los destinatarios y se define cuántos días tendrá disponible el enlace (3, 7, 14 o 30 días). 

3. Al confirmar, el sistema genera automáticamente un **enlace único e intransferible** para cada empleado seleccionado. 

4. El Administrador copia cada enlace y lo comparte con el empleado por el medio disponible (correo electrónico externo, WhatsApp, mensaje interno, etc.). Si el empleado no tiene correo registrado, el sistema lo indica explícitamente para que el enlace se comparta por otro canal. 

5. El empleado accede al enlace desde cualquier dispositivo o navegador, **sin necesidad de tener cuenta ni contraseña en el sistema** . 

6. Al ingresar al enlace, el empleado ve el título, descripción y las instrucciones de la evaluación, y puede iniciarla cuando esté listo. 

El sistema no envía correos electrónicos automáticamente. El envío del enlace al empleado es responsabilidad del Administrador, quien puede usar el canal de comunicación que prefiera. 

## **Experiencia del empleado al responder** 

- El empleado ve las preguntas una a una (o en bloque, según configuración). 

- Si la evaluación tiene límite de tiempo, ve un contador regresivo. Al agotarse, el sistema registra las respuestas enviadas hasta ese momento. 

- Al finalizar, el sistema muestra el resultado inmediatamente para las preguntas de selección y verdadero/falso. 

- Las preguntas de texto libre quedan marcadas como “Pendiente calificación” hasta que el Administrador las revise manualmente. 

- Si el enlace ya venció o la evaluación ya fue completada, el sistema muestra un mensaje explicativo y no permite acceder. 

## **Respuesta en nombre del empleado (imputación)** 

Cuando el empleado no tiene acceso digital (sin computador, sin correo, sin dispositivo), el Administrador puede responder la evaluación en su nombre desde el panel de resultados, dejando registro de que fue respondida por el instructor. Esto garantiza que todos los trabajadores puedan ser evaluados sin importar su acceso tecnológico. 

## **Seguimiento y resultados** 

Desde el panel de resultados de cada evaluación, el Administrador puede ver: 

- Estado de cada intento: Pendiente, En progreso, Completado, Expirado. 

- Puntaje obtenido y resultado (Aprobado / Reprobado). 

- Detalle pregunta por pregunta de cada intento. 

- Indicador de intentos con preguntas de texto libre pendientes de calificación manual. 

- Fecha de envío del enlace y fecha de completado. 

## **Calificación manual de preguntas de texto libre** 

Para los intentos que incluyen preguntas abiertas, el Administrador puede abrir el detalle del intento, revisar la respuesta escrita por el empleado, asignar el puntaje correspondiente y dejar un comentario de retroalimentación. El sistema recalcula automáticamente el puntaje total y el resultado final (aprobado/reprobado) al guardar la calificación. 

## **Vista de evaluaciones desde el perfil del empleado** 

Desde el perfil de cada empleado en el módulo de Empleados es posible ver todas las evaluaciones que le han sido asignadas, con su estado actual y resultado. 

## **Módulo 11: Centro de Notificaciones y Alertas** 

## **Descripción general** 

Este módulo es el sistema transversal de comunicación y alerta del SG-SST Admin. No tiene una pantalla propia visible en el menú, sino que opera de fondo conectando todos los demás módulos: detecta situaciones que requieren atención, genera las notificaciones correspondientes y las presenta al usuario en el momento y lugar apropiados. 

Su función es garantizar que ningún evento crítico pase desapercibido: una actividad vencida, una acción correctiva sin atender, un empleado que no ha leído su notificación de riesgos, o una evaluación sin responder son situaciones que el sistema detecta y comunica de forma proactiva. 

## **Tipos de notificación del sistema** 

El sistema genera notificaciones de tres naturalezas distintas: 

## **1. Notificaciones de obligatorio cumplimiento normativo** 

Son notificaciones que el empleado debe atender antes de poder continuar usando el sistema. No pueden ignorarse. 

||**Notificación**|**Quién la**<br>**recibe**|**Cuándo se genera**||
|---|---|---|---|---|



|Notificación de riesgos del cargo<br>(acuse de recibo)|Empleado|Al ser vinculado al sistema por primera<br>vez o al cambiar de cargo||
|---|---|---|---|



- El empleado ve la notificación al iniciar sesión y debe hacer clic en **“He leído y entendido esta información”** para continuar. 

- La aceptación queda registrada con fecha, hora y usuario como soporte probatorio. 

- El Administrador puede consultar quién ha aceptado y quién tiene notificaciones pendientes. 

## **2. Alertas operativas en el panel de control (dashboard)** 

Son indicadores visuales que aparecen en el panel principal del sistema, calculados automáticamente a partir de los datos de todos los módulos. No requieren acción inmediata pero señalan situaciones que deben atenderse. 

|**Alerta**|**Módulo**<br>**origen**|**Cuándo aparece**|
|---|---|---|
|Actividades vencidas<br>sin ejecutar|Programación|Cuando una actividad con fecha puntual ya pasó y<br>no fue marcada como realizada ni cancelada|
|Acciones correctivas<br>vencidas|Planes de<br>acción|Cuando una acción correctiva supera su fecha<br>límite sin ser marcada como realizada|
|Empleados sin evaluar|Evaluaciones|Cuando hay empleados activos que no han<br>completado ninguna evaluación activa|
|Evaluaciones<br>pendientes o en curso|Evaluaciones|Cuando hay intentos de evaluación en estado<br>pendiente o en progreso|
|Hallazgos abiertos con<br>acciones vencidas|Planes de<br>acción|Cuando un hallazgo tiene al menos una acción<br>correctiva vencida|
|Actividades de<br>inducción pendientes|Programación|Cuando hay actividades de tipo “Al ingreso”<br>programadas y aún no ejecutadas para empleados<br>recién vinculados|



Estas alertas se muestran con un código de color: 

- **Verde:** situación bajo control, no requiere atención. 

- **Amarillo:** atención requerida, hay situaciones pendientes. 

- **Rojo:** situación crítica, hay incumplimientos que deben atenderse de inmediato. 

## **3. Notificaciones de asignación de evaluaciones (enlace único por empleado)** 

Son notificaciones de tarea que se generan cuando el Administrador asigna una evaluación a uno o varios empleados. 

|**Paso**|**Descripción**|
|---|---|
|1. El Administrador asigna la<br>evaluación|Selecciona los empleados y define cuántos días tendrán<br>disponible el enlace (3, 7, 14 o 30 días)|
|2. El sistema genera un<br>enlace único|Un enlace exclusivo e intransferible por empleado, con<br>fecha de vencimiento automática|
|3. El Administrador comparte<br>el enlace|Lo copia y lo envía por correo externo, WhatsApp u otro<br>canal disponible|
|4. El empleado recibe y<br>responde|Accede desde cualquier dispositivo sin necesidad de cuenta<br>ni contraseña|
|5. El enlace vence<br>automáticamente|Si el empleado no responde antes de la fecha límite, el<br>enlace deja de funcionar|



El sistema **no envía correos automáticamente** . La distribución del enlace es responsabilidad del Administrador. Si el empleado no tiene correo registrado, el sistema lo indica para que el enlace se comparta por otro canal. 

## **Módulo 12: Sitios, Recursos e Inspecciones** 

## **Descripción general** 

Este módulo permite organizar la empresa por **ubicaciones o unidades físicas** (sedes, plantas, bodegas, obras, pisos, áreas geográficas) y gestionar dentro de cada una sus recursos físicos, inspecciones de seguridad y tareas de seguimiento. Es especialmente útil para empresas con múltiples sedes o instalaciones donde los riesgos, los equipos y las responsabilidades varían según el lugar. 

Con este módulo, las inspecciones dejan de ser documentos genéricos y pasan a estar vinculadas a un lugar concreto, con sus propios recursos y responsables. 

## **Funcionalidades incluidas** 

## **Gestión de sitios** 

- Creación de sitios con nombre y descripción (sede principal, planta norte, bodega, obra, etc.). 

- Edición y desactivación de sitios sin perder su historial. 

## **Miembros del sitio** 

- Asociación manual de usuarios registrados en el sistema a uno o varios sitios. 

- Un usuario puede pertenecer a más de un sitio simultáneamente. 

- La pertenencia al sitio determina qué inspecciones y recursos puede ver cada usuario. 

## **Recursos del sitio (Assets)** 

- Registro de elementos o recursos físicos asociados al sitio: equipos, máquinas, instalaciones, herramientas, vehículos. 

- Cada recurso queda vinculado a su sitio como punto de referencia para inspecciones y tareas. 

## **Inspecciones** 

- Generación de inspecciones a partir de plantillas predefinidas (por ejemplo: inspección locativa, inspección de EPP, inspección de equipos, orden y aseo). 

- Cada inspección registra: responsable, fecha de creación, identificador único, última versión y el sitio al que pertenece. 

- Historial de versiones por inspección para seguimiento de cambios en el tiempo. 

## **Acciones y tareas** 

- Creación de tareas directamente desde el resultado de una inspección o de forma independiente. 

- Seguimiento del estado de cada tarea: abierta, en progreso, cerrada. 

- Soporte para acciones recurrentes, útiles para mantenimientos periódicos o verificaciones con frecuencia definida. 

## **Plan de Desarrollo y Propuesta de Inversión** 

## **Metodología de entrega** 

El proyecto se desarrolla en **fases entregables e independientes** . Cada fase produce módulos funcionales que el cliente puede usar, probar y aprobar antes de iniciar la siguiente. Esto reduce el riesgo, permite ajustes tempranos y garantiza que el sistema sea útil desde las primeras semanas, sin esperar a que todo esté terminado. 

Al finalizar cada fase se realiza una sesión de revisión con el cliente para validar los entregables, recibir retroalimentación e incorporar ajustes menores antes de continuar. 

## **Fase 1 — Base del Sistema** _**(MVP Fundacional)**_ 

**Duración estimada:** 6 semanas 

## **Módulos incluidos:** 

|**Módulo**|**Descripción**|
|---|---|
|Módulo 1: Acceso al Sistema|Cuentas de usuario, roles, inicio de sesión, notificación de<br>riesgos y acuse de recibo digital|
|Módulo 5: Configuración de la<br>Empresa|Datos legales, contacto, ubicación e identidad visual|
|Módulo 4: Cargos y Manual de<br>Funciones|Definición de cargos, nivel de riesgo ARL y manual de<br>funciones por cargo|
|Módulo 3: Registro de<br>Empleados|Expediente laboral SST, datos personales, seguridad<br>social, retiro|



**Resultado al finalizar:** El sistema está activo. La empresa puede crear cuentas, configurar su perfil institucional, registrar sus cargos con manual de funciones y gestionar el padrón de empleados. Los empleados reciben y aceptan la notificación de riesgos de su cargo al ingresar. 

**Valor de la fase:** $4.800.000 COP 

## **Fase 2 — Gestión Documental** 

**Duración estimada:** 3 semanas 

## **Módulos incluidos:** 

|**Módulo**|**Descripción**|
|---|---|
|Módulo 2: Gestión<br>Documental|Repositorio de documentos con codificación automática, flujo de<br>estados, control de versiones, clasificación PHVA y vinculación a<br>estándares de la Res. 0312|



**Resultado al finalizar:** La empresa puede centralizar y controlar toda su documentación del SG-SST de forma digital: políticas, procedimientos, formatos, matrices y actas con control de versiones y estado de aprobación. 

**Valor de la fase:** $3.600.000 COP 

## **Fase 3 — Operación SST: Actividades y Programación** 

**Duración estimada:** 5 semanas 

## **Módulos incluidos:** 

|**Módulo**|**Descripción**|
|---|---|
|Módulo 6: Catálogo de<br>Actividades|Biblioteca de actividades SST con tipo, audiencia y<br>documentos de soporte|
|Módulo 7: Programación y<br>Calendario|Cronograma anual, actividades periódicas, inducción<br>automática, registro de ejecución y evidencias|
|Módulo 11: Notificaciones<br>operativas|Alertas de actividades vencidas, actividades de inducción<br>pendientes (parcial)|



**Resultado al finalizar:** La empresa tiene su plan de trabajo anual en un calendario interactivo, puede registrar la ejecución de cada actividad con asistencia y evidencias, y recibe alertas cuando algo se vence. 

**Valor de la fase:** $5.200.000 COP 

## **Fase 4 — Seguimiento y Control: Hallazgos y Dashboard** 

**Duración estimada:** 4 semanas 

## **Módulos incluidos:** 

|**Módulo**|**Descripción**|
|---|---|
|Módulo 8: Planes de Acción<br>y Hallazgos|Registro de no conformidades, observaciones, mejoras y<br>riesgos con acciones correctivas y seguimiento|
|Módulo 9: Dashboard e<br>Indicadores|Panel de control con KPIs automáticos, semáforos de<br>cumplimiento y resúmenes por módulo|



Módulo 11: Notificaciones de Alertas de acciones vencidas, hallazgos abiertos (completa el seguimiento módulo 11) 

**Resultado al finalizar:** El sistema es capaz de medir su propio desempeño. La dirección puede ver en tiempo real el estado del SG-SST: qué se cumplió, qué está pendiente y qué tiene riesgo de incumplimiento normativo. 

**Valor de la fase:** $4.400.000 COP 

## **Fase 5 — Evaluaciones y Verificación del Aprendizaje** 

**Duración estimada:** 4 semanas 

## **Módulos incluidos:** 

|**Módulo**|**Descripción**|
|---|---|
|Módulo 10:<br>Evaluaciones|Creación de evaluaciones, asignación con enlace único por empleado,<br>calificación automática y manual, seguimiento de resultados|



**Resultado al finalizar:** El ciclo PHVA queda cerrado. La empresa puede demostrar no solo que ejecutó las capacitaciones, sino que verificó que los trabajadores comprendieron el contenido. Los resultados quedan registrados y son consultables en el dashboard. 

**Valor de la fase:** $4.200.000 COP 

## **Fase 6 — Sitios, Recursos e Inspecciones** 

**Duración estimada:** 3 semanas 

## **Módulos incluidos:** 

**Módulo Descripción** 

|Módulo 12: Sitios,<br>Recursos e Inspecciones|Gestión de sedes y ubicaciones, asociación de miembros,<br>registro de recursos físicos, inspecciones desde plantillas y<br>tareas de seguimiento||
|---|---|---|



**Resultado al finalizar:** La empresa puede organizar su operación por ubicación física. Cada sede o planta tiene sus propios recursos documentados, sus inspecciones de seguridad trazables y sus tareas de seguimiento con responsables y fechas. Ideal para empresas con múltiples sedes, obras o instalaciones con riesgos diferenciados. 

**Valor de la fase:** $4.800.000 COP 

## **Resumen de inversión** 

|**Fase**|**Módulos**|**Duración**|**Valor**|
|---|---|---|---|
|Fase 1 — Base del<br>Sistema|Acceso, Configuración, Cargos,<br>Empleados|6 semanas|$4.800.000<br>COP|
|Fase 2 — Gestión<br>Documental|Documentos|3 semanas|$3.600.000<br>COP|
|Fase 3 — Operación<br>SST|Actividades, Programación,<br>Notificaciones (parcial)|5 semanas|$5.200.000<br>COP|
|Fase 4 —<br>Seguimiento y Control|Hallazgos, Dashboard,<br>Notificaciones (completo)|4 semanas|$4.400.000<br>COP|
|Fase 5 —<br>Evaluaciones|Evaluaciones y verificación|4 semanas|$4.200.000<br>COP|
|Fase 6 — Sitios e<br>Inspecciones|Sitios, recursos, inspecciones y<br>tareas|3 semanas|$4.800.000<br>COP|
|**Total del proyecto**|**12 módulos**|**~25 semanas /**<br>**6 meses**|**$27.000.000**<br>**COP**|



## **Forma de pago sugerida** 

|**Forma de pago sugerida**|||
|---|---|---|
|**Momento**|**Porcentaje**|**Valor**|
|Firma del contrato / inicio del proyecto|30%|$8.100.000 COP|
|Entrega y aprobación de la Fase 2|25%|$6.750.000 COP|
|Entrega y aprobación de la Fase 4|25%|$6.750.000 COP|
|Entrega y aprobación de la Fase 6 (cierre)|20%|$5.400.000 COP|



## **Qué está incluido en el desarrollo** 

- Diseño de interfaz (UI) y experiencia de usuario (UX) de todos los módulos. 

- Desarrollo completo del sistema web accesible desde cualquier navegador. 

- Sesiones de revisión al finalizar cada fase. 

- Correcciones y ajustes menores derivados de las revisiones (hasta dos rondas por fase). 

- Documento de entrega con instrucciones básicas de uso. 

## **Qué no está incluido y se cotiza por separado** 

- Base de datos en la nube con soporte multi-empresa (múltiples clientes usando el mismo sistema). 

- Servidor de producción, hosting y certificado SSL. 

- Integración con sistemas externos (nómina, Active Directory, correo corporativo). 

- ● Funcionalidades de visión futura (Matriz IPER, Auditoría interna, Reportes PDF, Organigrama). 

- Soporte técnico y mantenimiento post-entrega (se cotiza como servicio mensual independiente o por si una eventualidad ocurre). 

**Nota sobre plazos:** Los tiempos estimados asumen dedicación del equipo de desarrollo a este proyecto y disponibilidad del cliente para revisiones y aprobaciones en un plazo 

máximo de 5 días hábiles por fase. Retrasos en aprobaciones o cambios de alcance durante el desarrollo pueden extender los plazos. 

