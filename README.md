# Motiva Shift

Motiva Shift es una aplicación móvil-first para crear y consultar calendarios de trabajo basados en ciclos configurables. La versión inicial incluye un ejemplo de turno americano, pero el motor admite cualquier secuencia de trabajo y descanso.

## Estado

**Versión 0.1.0 — prototipo funcional web**

Incluye:

- Calendario mensual con navegación.
- Motor genérico de cadencias.
- Turnos configurables: nombre, abreviatura, horario, color y tipo.
- Fecha de referencia para alinear el ciclo.
- Excepciones por día, festivos manuales y notas.
- Español e inglés.
- Tema claro, oscuro o según el sistema.
- Persistencia local con IndexedDB.
- Exportación e importación de copia de seguridad JSON.
- Diseño responsive preparado para empaquetarse con Capacitor.

## Requisitos

- Node.js 22.12 o superior.
- npm 10 o superior.

## Puesta en marcha

```bash
cd app
npm install
npm run dev
```

Vite mostrará una dirección local, normalmente `http://localhost:5173`.

## Comprobaciones

```bash
npm run typecheck
npm run test
npm run build
```

## Estructura

```text
motiva-shift/
├── README.md
├── CHANGELOG.md
├── docs/
├── prompts/
└── app/
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── domain/
    │   ├── i18n/
    │   ├── services/
    │   └── stores/
    └── package.json
```

## Flujo de trabajo recomendado

1. Abrir la carpeta raíz `motiva-shift` en MiMo Code o Codex.
2. Leer `docs/PRODUCT_SPEC.md`, `docs/ARCHITECTURE.md` y `docs/DEVELOPMENT_RULES.md` antes de modificar el código.
3. Trabajar en cambios pequeños y verificables.
4. Ejecutar `npm run check` antes de cada commit.
5. Registrar cambios relevantes en `CHANGELOG.md`.

## Datos y privacidad

La versión 0.1 funciona sin cuenta y guarda los datos en el propio navegador mediante IndexedDB. No envía calendarios, notas ni configuraciones a ningún servidor.

## Próximos pasos

Consulta `docs/ROADMAP.md`. Capacitor, Android Studio, publicidad y publicación en Google Play se incorporarán después de estabilizar el núcleo web.
