# Historial de cambios

Todos los cambios relevantes de Motiva Shift se documentarán aquí.

## [0.2.1] - 2026-07-22

### Corregido

- Eliminado el modo de barra lateral de escritorio (980px). La app siempre muestra navegación inferior.
- Lienzo móvil único con `--app-max-width: 430px`. En escritorio se ve un teléfono centrado con sombra discreta.
- El editor de día ahora se teletransporta a `#app-overlay-root` dentro del lienzo móvil, no al body completo.
- Scroll del body bloqueado mientras el editor de día está abierto.
- Gestión de foco: al abrir el editor se enfoca, al cerrar se devuelve el foco al día que lo abrió.
- Configuración ahora es siempre de una columna, sin media queries de 2-columnas o 4-columnas.
- Secciones de configuración convertidas en acordeones colapsables.
- Restaurada la edición del nombre de cada turno en el editor de tipos de turno.
- `showTimes` ahora funciona correctamente: muestra el horario en las celdas del calendario cuando está activado.
- Todos los botones e interactivos alcanzan al menos 44×44 px (icon-button, cycle-row actions, color picker).
- Tipografía ajustada: etiquetas de campo a 14px, números de día a 13px, sigla de turno a 14px.
- Colores predeterminados uniformes: todos los turnos de trabajo usan el color principal, libre usa gris neutro.
- `showTimes` desactivado por defecto para nuevos perfiles.

### Añadido

- `_meta` en cada JSON de idioma con `code`, `nativeName` y `dir`.
- Auto-descubrimiento de idiomas con `import.meta.glob` — basta copiar un JSON y traducirlo.
- Selector de idioma dinámico basado en `_meta.nativeName`.
- Variable CSS `--app-max-width` como única referencia de ancho del lienzo.
- Overlay root `#app-overlay-root` para overlays alineados con el lienzo móvil.
- Clase `body.sheet-open` para bloquear scroll del body.
- Prueba de consistencia de claves i18n entre idiomas.

## [0.2.0] - 2026-07-22

### Cambiado

- Diseño mobile-first completo optimizado para teléfonos Android en orientación vertical.
- Nueva pantalla inicial "Hoy" con turno actual, próximo cambio y días relevantes.
- Barra de navegación inferior fija con 4 accesos: Inicio, Calendario, Configuración e Información.
- Calendario mensual simplificado: cada día muestra número, abreviatura del turno e indicador de nota.
- Festivos marcados con franja diagonal. Estrella reservada para notas.
- Colores predeterminados uniformes con interruptor de colores individuales.
- Configuración reorganizada en secciones.
- i18n reorganizada a archivos JSON separados.

## [0.1.1] - 2026-07-22

### Corregido

- Sustituidas las direcciones internas del registro npm por el registro público.
- Ajustado el requisito documentado de Node.js a la versión mínima real: 22.18.0.

## [0.1.0] - 2026-07-21

### Añadido

- Proyecto Vue 3, TypeScript y Vite con diseño móvil-first.
- Motor genérico de ciclos de trabajo con fechas anteriores y posteriores a la referencia.
- Patrón de demostración americano: dos tardes, dos mañanas, dos noches y seis descansos.
- Calendario mensual con navegación, turno actual y siguiente turno de trabajo.
- Editor de tipos de turno, horarios, nombres, siglas y colores.
- Editor ordenable de la cadencia.
- Excepciones de turno, notas y festivos por día.
- Varios calendarios guardados.
- Temas claro, oscuro y automático.
- Español e inglés mediante Vue I18n.
- Persistencia offline con IndexedDB y Dexie.
- Exportación e importación JSON.
- Doce pruebas unitarias del motor, persistencia y utilidades de fechas.
