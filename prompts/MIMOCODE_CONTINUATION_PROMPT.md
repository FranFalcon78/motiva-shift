# Prompt inicial para MiMo Code

Abre y trabaja sobre la carpeta raíz del repositorio `motiva-shift`.

Antes de modificar nada, lee completamente:

- `AGENTS.md`
- `docs/PRODUCT_SPEC.md`
- `docs/ARCHITECTURE.md`
- `docs/ROADMAP.md`
- `docs/DEVELOPMENT_RULES.md`
- `CHANGELOG.md`

La aplicación actual es Motiva Shift v0.1, creada con Vue, TypeScript, Vite, Pinia, Vue Router, Vue I18n y Dexie. No reemplaces el stack, no conviertas el patrón americano en una regla fija y no introduzcas backend, cuentas, analítica, publicidad ni Capacitor sin una tarea expresa.

Primero ejecuta desde `app/`:

```bash
npm install
npm run check
```

Después informa de forma breve del estado que has encontrado y espera una tarea concreta. Para cualquier cambio:

1. Mantén la lógica de cálculo en `src/domain`.
2. Añade español e inglés a todo texto nuevo.
3. Añade pruebas para lógica nueva.
4. Conserva compatibilidad móvil, tema oscuro y accesibilidad.
5. Ejecuta `npm run check` al finalizar.
6. Actualiza `CHANGELOG.md` cuando el cambio sea visible.

No edites `node_modules` ni `dist`.
