# Historial de cambios

Todos los cambios relevantes de Motiva Shift se documentarán aquí.

## [0.4.0] - 2026-07-25

### Preparación para Google Play

- **Firma de release:** `app/build.gradle` carga `keystore.properties` condicionalmente. Eliminadas contraseñas hardcodeadas. Añadido `keystore.properties.example` como plantilla.
- **AndroidManifest:** `allowBackup="false"`, `usesCleartextTraffic="false"`, añadido `data_extraction_rules.xml` para API 31+.
- **Versionado:** `versionCode=1` (primera subida), `versionName="0.4.0"`. Documentado que `versionCode` debe incrementarse en cada subida.
- **SDK:** compileSdk=36, targetSdk=36, minSdk=24 (Capacitor 8 compatible).
- **Scripts Android:** añadidos `android:sync`, `android:open`, `android:debug`, `android:bundle` en `package.json`.
- **GitHub Actions:** workflow CI con typecheck, tests, build y build debug Android en PRs.
- **Política de privacidad:** reubicada en `docs/privacy-policy/` para GitHub Pages (español + inglés).
- **Página de inicio:** `docs/index.html` como landing page para GitHub Pages.
- **Store listing:** carpetas `store-listing/es-ES/` y `store-listing/en-US/` con nombre, descripción, notas de versión.
- **Checklist gráficos:** `store-listing/GRAPHICS_CHECKLIST.md` con requisitos de iconos y capturas.
- **Play Console checklist:** `docs/PLAY_CONSOLE_CHECKLIST.md` con todos los pasos manuales.
- **Release Android:** `docs/RELEASE_ANDROID.md` con instrucciones de compilación y publicación.
- **Test plan:** `docs/MANUAL_TEST_PLAN.md` con 15 categorías de pruebas.
- **Protección publicitaria:** `adConfig.ts` advierte si publicidad activada en build de producción.
- **Publicidad desactivada:** `VITE_ADVERTISING_ENABLED=false` por defecto en todas las builds.

## [0.3.0] - 2026-07-25

### Añadido

- Arquitectura publicitaria desacoplada preparada para Google AdMob.
- Componente `AdBannerSlot.vue` en `src/components/advertising/`.
- Componente `AdBannerPlaceholder.vue` para modo demostración.
- Servicio abstracto `AdvertisingProvider` con implementación `NoopAdvertisingProvider`.
- Servicio de consentimiento `ConsentService` con implementación provisional `LocalConsentService`.
- Store reactivo `advertising.ts` con estados: disabled, waiting-consent, loading, loaded, unavailable, failed, removed.
- Configuración central `adConfig.ts` con variables de entorno Vite.
- Soporte para versión sin publicidad (`adsRemoved`).
- Modo demostración controlado por `VITE_AD_DEMO_MODE`.
- Variables de entorno: `VITE_ADVERTISING_ENABLED`, `VITE_AD_DEMO_MODE`, `VITE_AD_PROVIDER`, `VITE_AD_TEST_MODE`.
- Archivo `.env.example` con valores seguros desactivados.
- Documentación `docs/ADVERTISING_ARCHITECTURE.md`.
- Documentación `docs/MONETIZATION.md` actualizada.
- Claves i18n `advertising.placeholder`, `advertising.privacyOptions`, `advertising.loading`, `advertising.unavailable`.

### Cambiado

- `AppShell.vue` ahora importa `AdBannerSlot` desde `components/advertising/`.
- `.gitignore` excluye `.jks`, `.keystore`, `key.properties`, `google-services.json`.
- Versión actualizada a 0.3.0.

## [0.2.2] - 2026-07-24

### Eliminado

- Aviso institucional de la pantalla "Información" y sus claves de traducción (`disclaimerTitle`, `disclaimer`) en español e inglés.
- Opción "Mostrar horarios en el calendario" de Configuración. El calendario mensual solo muestra número, abreviatura e indicadores. El horario se mantiene en el editor de día al pulsar una celda.
- Claves `showTimes` y `settings.showTimes` de los JSONs de idioma.

### Corregido

- Cadencia de turnos rediseñada para móvil: cada posición usa dos filas (selector + botones de acción), sin desplazamiento horizontal ni elementos recortados en 360–430 px.
- Todos los botones de la cadencia alcanzan al menos 44×44 px.
- Ningún select, input o grupo de acciones supera el ancho del contenedor.

### Añadido

- Componente `AdBannerSlot.vue` para futuro banner publicitario, desactivado por defecto.
- Carpeta `assets/branding/` con icono maestro SVG (1024×1024).
- Documentación `docs/MONETIZATION.md` con plan de integración publicitaria.
- Claves `adBanner.placeholder` en español e inglés.

### Cambiado

- Icono de "Información" actualizado al cuadrado azul con reloj blanco (consistente con favicon).
- Versión web actualizada a 0.2.2.

## [0.2.1] - 2026-07-22

### Corregido

- Eliminado el modo de barra lateral de escritorio (980px).
- Lienzo móvil único con `--app-max-width: 430px`.
- Editor de día alineado con el lienzo móvil.
- Configuración siempre de una columna, con acordeones.
- Restaurada edición del nombre de cada turno.
- `showTimes` implementado correctamente (ahora eliminado en 0.2.2).
- Colores predeterminados uniformes.
- i18n auto-descubierta con `_meta`.

## [0.2.0] - 2026-07-22

### Cambiado

- Diseño mobile-first completo.
- Nueva pantalla "Hoy".
- Barra inferior con 4 tabs.
- Calendario simplificado.
- Colores uniformes con interruptor individual.
- Configuración en secciones.
- i18n reorganizada a JSON.

## [0.1.1] - 2026-07-22

### Corregido

- Registro npm y requisito de Node.js.

## [0.1.0] - 2026-07-21

### Añadido

- Proyecto Vue 3, TypeScript, Vite.
- Motor genérico de ciclos.
- Calendario mensual.
- Editor de turnos y cadencia.
- Excepciones, festivos, notas.
- Varios calendarios.
- Temas claro/oscuro.
- Español e inglés.
- IndexedDB, export/import JSON.
- 12 pruebas unitarias.
