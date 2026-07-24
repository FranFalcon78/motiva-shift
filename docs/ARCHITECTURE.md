# Arquitectura técnica

## 1. Stack actual

- Vue 3 con Composition API.
- TypeScript.
- Vite.
- Pinia para estado de aplicación.
- Vue Router con historial hash, compatible con alojamiento estático y futuro contenedor móvil.
- Vue I18n para traducciones.
- Dexie como capa sobre IndexedDB.
- Vitest para pruebas unitarias.

Capacitor no está instalado aún. Se incorporará cuando la versión web sea estable.

## 2. Capas

### Dominio

`app/src/domain/shiftEngine.ts`

Contiene funciones puras para:

- Obtener el índice del ciclo.
- Resolver el turno calculado.
- Aplicar una excepción.
- Formatear el intervalo horario básico.

No importa Vue, Pinia, Dexie ni APIs del navegador. Esta separación permite probar la lógica con rapidez y reutilizarla en widgets o procesos nativos futuros.

### Utilidades de fechas

`app/src/utils/date.ts`

Las diferencias se calculan con ordinales UTC construidos desde año, mes y día. Esto evita errores por cambios de horario de verano. Los objetos `Date` usados para interfaz se crean al mediodía local para reducir saltos accidentales.

### Datos

`app/src/data/db.ts` contiene la base Dexie. `defaults.ts` crea el estado inicial y el patrón de demostración.

La base actual tiene una tabla clave-valor:

```text
state
└── key: "main"
    value: AppData
    updatedAt: ISO timestamp
```

Esta estructura es suficiente para v0.1. Una futura sincronización puede normalizar perfiles, turnos y excepciones en tablas separadas mediante una migración.

### Estado

`app/src/stores/app.ts`

Responsabilidades:

- Hidratación inicial.
- Guardado automático con debounce.
- Selección y gestión de perfiles.
- Operaciones estructurales de turnos y ciclo.
- Excepciones.
- Importación, exportación y restablecimiento.

Los componentes pueden editar campos simples reactivamente, pero las operaciones que afectan referencias deben pasar por acciones del store.

### Presentación

- `views/CalendarView.vue`: consulta y navegación mensual.
- `views/SettingsView.vue`: configuración completa.
- `views/AboutView.vue`: versión, privacidad y hoja de ruta.
- `components/CalendarGrid.vue`: cuadrícula accesible.
- `components/DayEditorSheet.vue`: excepción de un día.
- `components/AppShell.vue`: cabecera y navegación.

## 3. Modelo de cálculo

Para una fecha `D`, referencia `R` y ciclo de longitud `N`:

```text
elapsed = calendarDays(D - R)
index = ((elapsed % N) + N) % N
shift = cycle[index]
```

La doble operación modular es obligatoria porque JavaScript devuelve restos negativos para fechas anteriores.

Después se aplica la excepción de `D`:

- Si contiene `shiftTypeId`, sustituye el turno.
- Si no contiene `shiftTypeId`, conserva el turno calculado.
- `isHoliday` y `note` son independientes del turno.

## 4. Estrategia de internacionalización

La interfaz usa claves de Vue I18n. Los datos del usuario usan:

```ts
interface LocalizedText {
  [locale: string]: string
}
```

La función `localizedText` busca:

1. Código exacto.
2. Código base.
3. Español.
4. Inglés.
5. Primer valor disponible.

Esto permite añadir francés, alemán, italiano, árabe, chino, japonés o hindi sin cambiar el modelo.

## 5. Preparación para Android

Cuando se alcance el hito Android:

1. Instalar `@capacitor/core`, `@capacitor/cli` y `@capacitor/android`.
2. Configurar `webDir: "dist"`.
3. Ejecutar la compilación web.
4. Añadir y sincronizar Android.
5. Abrir el proyecto en Android Studio.
6. Sustituir APIs web sensibles por plugins cuando sea necesario.

La lógica de dominio y la persistencia local no deben depender de componentes nativos para conservar una única base de código.

## 6. Riesgos conocidos

- IndexedDB depende del origen; cambiar de puerto o dominio crea otro almacén. La exportación JSON reduce ese riesgo durante desarrollo.
- El modelo aún no incluye migrador por versiones; debe añadirse antes de cambiar `schemaVersion`.
- Los iconos del manifiesto son SVG de desarrollo. Google Play necesitará recursos PNG adaptativos y material gráfico final.
- La visualización simultánea de calendarios necesitará reglas claras de superposición y accesibilidad.
