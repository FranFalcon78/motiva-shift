# AGENTS.md — Motiva Shift

Este archivo contiene las reglas que deben seguir MiMo Code, Codex y cualquier agente que modifique el repositorio.

## Objetivo

Construir una agenda universal de turnos rotatorios que sea fiable, sencilla, local-first y publicable en Android. No programar reglas exclusivas para policías, sanitarios o el llamado turno americano: todos los patrones deben representarse mediante datos configurables.

## Fuente de verdad

Antes de modificar código, leer:

1. `docs/PRODUCT_SPEC.md`
2. `docs/ARCHITECTURE.md`
3. `docs/ROADMAP.md`
4. `docs/DEVELOPMENT_RULES.md`
5. `CHANGELOG.md`

Cuando una petición contradiga esos documentos, documentar la nueva decisión en `docs/DECISIONS.md`.

## Comandos obligatorios

Trabajar desde `app/`:

```bash
npm install
npm run typecheck
npm run test:run
npm run build
```

Antes de considerar una tarea terminada, ejecutar:

```bash
npm run check
```

No afirmar que una tarea funciona si ese comando falla.

## Invariantes del producto

- El cálculo de turnos debe funcionar para fechas anteriores y posteriores a la fecha de referencia.
- Usar módulo matemático positivo para ciclos; nunca el resto negativo de JavaScript directamente.
- Las excepciones de un día no deben alterar la cadencia base.
- Un festivo puede coexistir con un turno de trabajo.
- El turno nocturno puede terminar al día siguiente; no asumir que la hora final es posterior a la inicial.
- Todos los datos de usuario deben seguir siendo configurables.
- La aplicación debe seguir funcionando sin conexión para calcular y consultar turnos.
- Nunca borrar datos durante una migración silenciosamente.

## Arquitectura

- `src/domain/`: lógica pura del calendario; sin Vue, DOM ni IndexedDB.
- `src/data/`: persistencia y valores iniciales.
- `src/stores/`: coordinación de estado y acciones.
- `src/views/` y `src/components/`: interfaz.
- `src/i18n/`: todos los textos traducibles.
- `src/types/`: contratos compartidos.
- `src/utils/`: utilidades pequeñas y reutilizables.

La interfaz no debe volver a implementar fórmulas del motor. Debe usar `src/domain/shiftEngine.ts`.

## Idiomas

- No introducir textos visibles directamente en plantillas o componentes.
- Añadir la clave tanto en español como en inglés.
- Los nombres definidos por el usuario se almacenan como `LocalizedText` y admiten códigos de idioma arbitrarios.
- Usar propiedades CSS lógicas (`margin-inline`, `inset-inline`, etc.) para conservar compatibilidad futura con árabe y otros idiomas RTL.

## Datos

- La versión actual del esquema es `schemaVersion: 1`.
- Cualquier cambio incompatible exige una migración explícita y pruebas.
- Las copias JSON deben seguir siendo importables o proporcionar una migración clara.
- No añadir analítica, publicidad, sincronización o SDK externos sin actualizar la especificación de privacidad.

## Diseño y accesibilidad

- Prioridad móvil desde 320 px.
- Mantener objetivos táctiles cercanos a 44 px.
- No depender únicamente del color para comunicar el turno.
- Los botones de icono necesitan `aria-label`.
- Mantener foco visible, soporte de teclado y `prefers-reduced-motion`.
- Probar tema claro y oscuro.

## Estilo de código

- TypeScript estricto; no usar `any` salvo justificación documentada.
- Componentes Vue con `<script setup lang="ts">`.
- Nombres de código en inglés; textos de interfaz mediante i18n.
- Funciones pequeñas, retornos explícitos cuando mejoren claridad y comentarios solo para decisiones no obvias.
- Evitar dependencias nuevas cuando una utilidad corta y probada sea suficiente.

## Definición de terminado

Una tarea está terminada cuando:

1. Cumple el comportamiento solicitado.
2. Incluye pruebas para lógica nueva o corregida.
3. No rompe importación, persistencia ni traducciones.
4. Funciona en móvil y escritorio, claro y oscuro.
5. `npm run check` termina correctamente.
6. Se actualiza `CHANGELOG.md` si el cambio es visible para el usuario.
7. Se documenta una decisión arquitectónica nueva cuando corresponda.
