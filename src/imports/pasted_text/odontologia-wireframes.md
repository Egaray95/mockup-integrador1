Usar el PDF wireframe adjunto como referencia EXACTA de estructura, flujo y distribución visual.

IMPORTANTE:
- Respetar EXACTAMENTE el flujo y estructura del wireframe.
- NO reinterpretar el layout.
- NO inventar dashboards.
- NO crear nuevas pantallas.
- NO agregar módulos administrativos adicionales.
- NO mover componentes de posición.
- NO usar textos en inglés.
- Todo el contenido debe estar COMPLETAMENTE EN ESPAÑOL.
- SOLO convertir los wireframes en mockups modernos de alta fidelidad.
- Debe parecer una aplicación real desarrollada en Angular + PrimeNG.

OBJETIVO:
Diseñar un sistema web de citas odontológicas moderno, profesional y enterprise utilizando estilo visual inspirado en PrimeNG Premium Templates y PrimeFlex.

==================================================
ESTILO VISUAL GENERAL
==================================================

- Diseño enterprise moderno.
- Inspirado en PrimeNG Premium Templates.
- Apariencia profesional médica/odontológica.
- Minimalista y elegante.
- Fondo general gris muy claro.
- Tarjetas blancas.
- Sombras suaves.
- Bordes redondeados modernos.
- Espaciados amplios y consistentes.
- Tipografía moderna estilo PrimeNG.
- Responsive desktop-first.
- Apariencia realista de sistema Angular empresarial.

PALETA DE COLORES:
- Azul principal: #1976D2
- Azul claro: #E3F2FD
- Gris fondo: #F5F7FA
- Gris bordes: #DDE3EA
- Texto oscuro: #263238
- Verde éxito: #4CAF50

UTILIZAR COMPONENTES VISUALMENTE SIMILARES A:
- p-sidebar
- p-menu
- p-menubar
- p-card
- p-dropdown
- p-calendar
- p-inputText
- p-inputTextarea
- p-password
- p-button
- p-dialog
- p-steps
- p-chip
- p-tag
- p-avatar
- p-divider
- p-inputOtp

==================================================
LAYOUT GENERAL
==================================================

La aplicación debe tener:

- Sidebar fijo a la izquierda.
- Menú vertical SIEMPRE a la izquierda.
- NO usar navegación horizontal como menú principal.
- Header superior delgado únicamente para:
  - avatar usuario,
  - nombre usuario,
  - notificaciones.

SIDEBAR IZQUIERDO:
- Logo moderno de clínica dental.
- Nombre:
  “Clínica Internacional Perú-Cuba”

Opciones:
- Reservar Cita
- Mis Citas
- Historial de Citas
- Especialidades
- Odontólogos
- Mi Perfil
- Cerrar sesión

Diseño:
- Sidebar blanco.
- Íconos modernos.
- Hover elegante.
- Opción activa resaltada en azul.
- Estilo PrimeNG.

==================================================
PANTALLA 1 — LOGIN
==================================================

Crear pantalla moderna de inicio de sesión.

IMPORTANTE:
- Mantener estructura simple del wireframe.
- NO agregar dashboard.
- NO agregar secciones extra.

ELEMENTOS:
- Card centrada.
- Logo odontológico moderno.
- Título:
  “Sistema de Citas Odontológicas”
- Subtítulo:
  “Clínica Internacional Perú-Cuba”

CAMPOS:
- Usuario
- Contraseña

BOTONES:
- Ingresar
- Registrarse

DISEÑO:
- Formulario moderno.
- Inputs PrimeNG.
- Fondo suave médico.
- Imagen lateral médica elegante relacionada a odontología.
- Sombras suaves.
- Bordes modernos.

==================================================
PANTALLA 2 — REGISTRO DE PACIENTE
==================================================

IMPORTANTE:
- Mantener EXACTAMENTE el flujo del wireframe.
- Usar diseño wizard moderno.

==================================================
PASO 1 — VALIDACIÓN DOCUMENTO
==================================================

Título:
“Registrarse”

COMPONENTES:
- Dropdown:
  “Tipo de documento”
- Input:
  “Número de documento”
- Botón:
  “Validar”
- Link:
  “Iniciar sesión”

DISEÑO:
- Card moderna.
- Inputs PrimeNG.
- Espaciados amplios.

==================================================
PASO 2 — DATOS PERSONALES
==================================================

Formulario moderno con:

- Nombres
- Apellido paterno
- Apellido materno
- Correo electrónico

DISEÑO:
- Inputs modernos PrimeNG.
- Labels elegantes.
- Tarjeta blanca.
- Bordes suaves.

==================================================
PASO 3 — CONFIRMACIÓN
==================================================

Mostrar modal de confirmación estilo PrimeNG.

MENSAJE:
“¿Está seguro de registrarse?”

BOTONES:
- No
- Sí

DISEÑO:
- p-dialog moderno.
- Botón confirmar verde.
- Botón cancelar gris.
- Modal elegante.

==================================================
PASO 4 — VALIDACIÓN CÓDIGO
==================================================

Pantalla de validación OTP moderna.

ELEMENTOS:
- Mensaje:
  “Se envió un código de validación a su correo electrónico”
- Input OTP de 6 dígitos.
- Botón:
  “Confirmar”
- Link:
  “Reenviar código”
- Contador regresivo:
  “60 segundos”

DISEÑO:
- Estilo PrimeNG moderno.
- Inputs OTP grandes.
- Ícono correo elegante.

==================================================
PANTALLA 3 — RESERVAR CITA
==================================================

IMPORTANTE:
- Respetar EXACTAMENTE el layout del wireframe.
- NO mover componentes.
- NO usar diseño de dashboard.
- NO colocar horarios al lado derecho.
- Todos los componentes deben ir en una sola columna vertical.

==================================================
HEADER CONTENIDO
==================================================

Título:
“Reservar Cita”

Subtítulo:
“Siga los pasos para programar su atención odontológica”

==================================================
STEPS
==================================================

Mostrar Steps horizontal moderno:

1. Selección de Cita
2. Confirmación
3. ¡Listo!

DISEÑO:
- Paso activo azul.
- Pasos inactivos gris.
- Estilo PrimeNG.

==================================================
FORMULARIO
==================================================

ORDEN EXACTO DE COMPONENTES:

------------------------------------------------
1. ESPECIALIDAD
------------------------------------------------

Dropdown PrimeNG.

Label:
“Especialidad”

Ejemplo:
“Odontología General”

------------------------------------------------
2. ODONTÓLOGO
------------------------------------------------

Dropdown PrimeNG.

Label:
“Odontólogo”

Ejemplo:
“Dr. Carlos Mendoza”

------------------------------------------------
3. INFORMACIÓN DEL ODONTÓLOGO
------------------------------------------------

A la derecha de los inputs  mostrar tarjeta informativa del odontologo moderna.

CONTENIDO:
- Avatar circular
- Nombre completo
- Especialidad
- Experiencia
- Sede
- Rating estrellas
- Descripción corta profesional

DISEÑO:
- Card vertical elegante.
- Fondo blanco.
- Sombras suaves.
- Íconos médicos.

------------------------------------------------
4. FECHA
------------------------------------------------

Campo calendario PrimeNG.

Label:
“Fecha”

------------------------------------------------
5. HORARIOS DISPONIBLES
------------------------------------------------

IMPORTANTE:
- Deben ir DEBAJO del campo fecha.
- NO colocarlos al costado.
- NO usar columnas laterales.

Título:
“Horarios disponibles”

Mostrar horarios como chips seleccionables.

Ejemplos:
- 09:00 AM
- 09:30 AM
- 10:00 AM
- 10:30 AM
- 03:00 PM
- 04:30 PM

DISEÑO:
- Chips modernos.
- Hover azul.
- Estado seleccionado azul sólido.
- Espaciado uniforme.

------------------------------------------------
6. OBSERVACIONES
------------------------------------------------

Textarea moderno PrimeNG.

Label:
“Observaciones (Opcional)”

Placeholder:
“¿Algún síntoma o detalle que debamos saber?”

------------------------------------------------
7. BOTONES
------------------------------------------------

Botón izquierdo:
“Cancelar”

Botón derecho:
“Siguiente paso”

DISEÑO:
- Cancelar gris.
- Siguiente azul.
- Estilo PrimeNG.

==================================================
PANTALLA 4 — CONFIRMACIÓN CITA
==================================================

Diseñar pantalla moderna de confirmación.

MOSTRAR:
- Especialidad
- Odontólogo
- Fecha
- Hora
- Duración aproximada
- Precio

DISEÑO:
- Card resumen elegante.
- Íconos médicos.
- Divisores suaves.
- Estilo PrimeNG.

MENSAJE:
“La cita debe ser cancelada hasta 12 horas antes.”

BOTONES:
- Atrás
- Confirmar Cita

==================================================
PANTALLA 5 — CITA REGISTRADA EXITOSAMENTE
==================================================

Diseñar pantalla de éxito moderna.

ELEMENTOS:
- Check verde grande.
- Mensaje:
  “¡Cita reservada con éxito!”
- Resumen de cita.
- Confirmación de correo enviado.

BOTÓN:
“Ir a mis citas”

DISEÑO:
- Minimalista.
- Profesional.
- PrimeNG moderno.

==================================================
RESTRICCIONES IMPORTANTES
==================================================

- NO inventar dashboards.
- NO agregar KPIs.
- NO agregar tablas.
- NO crear módulos administrativos adicionales.
- NO usar diseño SaaS genérico.
- NO usar glassmorphism.
- NO usar neumorphism.
- NO usar dark mode.
- NO usar gradientes exagerados.
- NO convertirlo en app móvil.
- NO cambiar la estructura del wireframe.
- SOLO mejorar visualmente los componentes existentes.
- Mantener exactamente el flujo original del PDF adjunto.