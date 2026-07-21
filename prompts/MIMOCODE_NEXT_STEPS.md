# Prompt inicial para continuar en MiMo Code

Trabaja sobre el repositorio Motiva Shift existente. Antes de modificarlo, lee:

- `docs/PRODUCT_SPEC.md`
- `docs/ARCHITECTURE.md`
- `docs/DEVELOPMENT_RULES.md`
- `docs/ROADMAP.md`

Objetivo inmediato: mejorar la versión 0.1 sin cambiar su modelo de datos ni añadir Capacitor todavía.

Procedimiento:

1. Ejecuta `cd app && npm install && npm run check`.
2. Revisa la interfaz a 360 px, 768 px y escritorio.
3. Corrige únicamente errores reproducibles.
4. Mantén la lógica de cadencias fuera de los componentes.
5. Añade pruebas para cualquier cambio en `src/domain`.
6. No añadas servicios remotos, cuentas, publicidad ni analítica.
7. Resume los archivos modificados y el motivo de cada cambio.

Primera tarea sugerida: revisar accesibilidad y experiencia táctil del editor de ciclo, sin rediseñar por completo la aplicación.
