# Prompt de revisión para Codex

Revisa el repositorio Motiva Shift como responsable técnico. Lee primero `AGENTS.md` y todos los documentos de `docs/`.

Objetivo de esta revisión:

- Detectar errores de cálculo de fechas, especialmente antes de la fecha de referencia, cambios de mes, años bisiestos y horario de verano.
- Revisar que las excepciones no muten la cadencia.
- Comprobar consistencia del modelo y riesgos de pérdida de datos.
- Revisar accesibilidad y usabilidad móvil.
- Detectar textos visibles fuera de i18n.
- Revisar errores TypeScript, Vue y Dexie.
- Identificar dependencias innecesarias o riesgos de seguridad.

Ejecuta desde `app/`:

```bash
npm ci
npm run check
```

Presenta primero los hallazgos ordenados por severidad y con archivo/línea. No hagas una refactorización amplia sin justificarla. Corrige únicamente problemas confirmados, añade pruebas de regresión y vuelve a ejecutar `npm run check`.
