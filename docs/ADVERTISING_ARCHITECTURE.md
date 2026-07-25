# Arquitectura Publicitaria — Motiva Shift

## Visión general

La capa publicitaria está desacoplada del resto de la aplicación. Ningún componente de calendario, inicio, configuración o información importa AdMob directamente.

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

## Estados del servicio

- `disabled` — publicidad apagada
- `waiting-consent` — esperando consentimiento
- `loading` — cargando banner
- `loaded` — banner visible
- `unavailable` — no hay anuncio disponible
- `failed` — error al cargar
- `removed` — eliminado manualmente

## Flujo futuro (Android + AdMob)

1. Iniciar consentimiento (UMP SDK)
2. Mostrar formulario si corresponde
3. Comprobar `canRequestAds`
4. Inicializar AdMob
5. Cargar banner adaptativo
6. Mostrar banner

**Nunca** solicitar anuncios antes de obtener consentimiento válido.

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
