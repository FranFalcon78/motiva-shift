# Prompt de revisión para Codex

Revisa el repositorio Motiva Shift como una aplicación Vue 3 + TypeScript destinada a convertirse posteriormente en Android mediante Capacitor.

Lee primero la documentación de `docs/`. Después:

1. Ejecuta `cd app && npm install && npm run check`.
2. Busca errores de cálculo de fechas, especialmente antes de la fecha de referencia, años bisiestos y zonas horarias.
3. Comprueba que una excepción no modifica la cadencia global.
4. Revisa validación de importaciones JSON y persistencia IndexedDB.
5. Comprueba accesibilidad básica, internacionalización y diseño a 360 px.
6. No implementes funciones fuera de la versión 0.1.
7. Aplica correcciones pequeñas con pruebas.
8. Entrega un resumen priorizado: bloqueantes, importantes y mejoras opcionales.
