# Arquitectura Publicitaria — Motiva Shift

## Visión general

La capa publicitaria está desacoplada del resto de la aplicación. Ningún componente de calendario, inicio, configuración o información importa AdMob directamente.

**Estado actual (v0.4.0):** La publicidad está completamente desactivada. No hay SDK publicitario, no se muestran anuncios, no se reservan espacios.

## Estructura

```
src/
├── components/advertising/
│   ├── AdBannerSlot.vue        # Contenedor genérico del banner
│   └── AdBannerPlaceholder.vue # Placeholder visual para modo demo
├── services/advertising/
│   ├── types.ts                # Interfaces tipadas
│   ├── adConfig.ts             # Configuración central
│   ├── adService.ts            # Proveedor noop (sin SDK)
│   └── consentService.ts       # Consentimiento provisorio
└── stores/
    └── advertising.ts          # Estado reactivo
```

## Configuración

Las variables de entorno Vite controlan el comportamiento:

| Variable | Valor por defecto | Descripción |
|----------|-------------------|-------------|
| `VITE_ADVERTISING_ENABLED` | `false` | Activa el sistema publicitario |
| `VITE_AD_DEMO_MODE` | `false` | Muestra placeholder visual |
| `VITE_AD_PROVIDER` | `admob` | Proveedor futuro |
| `VITE_AD_TEST_MODE` | `true` | Usa IDs de prueba |

**Protección de compilación:** Si `VITE_ADVERTISING_ENABLED=true` en una build de producción, se muestra un error en consola.

## Estados del servicio

- `disabled` — publicidad apagada
- `waiting-consent` — esperando consentimiento
- `loading` — cargando banner
- `loaded` — banner visible
- `unavailable` — no hay anuncio disponible
- `failed` — error al cargar
- `removed` — eliminado manualmente

## Fase futura: integración con AdMob

### Paso 1: Elegir integración
- Opción A: Plugin Capacitor mantenido (ej: `@capacitor-community/admob`)
- Opción B: Plugin nativo propio

### Paso 2: Integrar Google UMP
1. Instalar UMP SDK
2. Ejecutar `requestConsentInfoUpdate`
3. Mostrar formulario cuando `isPrivacyOptionsRequired()`
4. Comprobar `canRequestAds` antes de inicializar AdMob
5. Actualizar política de privacidad y Seguridad de datos

### Paso 3: Integrar AdMob
1. Inicializar Mobile Ads solo después de `canRequestAds = true`
2. Cargar banner adaptativo anclado
3. Ubicar encima de la navegación inferior
4. Usar siempre unidades de prueba durante desarrollo
5. Almacenar configuración de producción fuera del código

### Paso 4: Preparar para lanzamiento
1. Actualizar política de privacidad
2. Completar Seguridad de datos en Play Console
3. Marcar "Contiene anuncios" en Play Console
4. Actualizar `adsRemoved` si existe versión premium

## Versión sin publicidad

El estado `adsRemoved: boolean` permite desactivar toda la publicidad. Cuando es `true`:
- No se inicializan servicios
- No se reserva espacio
- No se muestra banner

## Seguridad

- No incluir IDs reales de AdMob en el código
- No incluir claves, secretos ni `.jks`/`.keystore` en Git
- Usar siempre IDs de prueba durante el desarrollo
- Revisar Seguridad de datos de Google Play antes de publicar
- No integrar Criteo ni mediación en la primera versión con publicidad
