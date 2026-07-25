# Monetización — Motiva Shift

## Estado actual (v0.4.0)

Motiva Shift **no contiene publicidad, analítica ni SDK publicitarios**. El sistema publicitario está preparado arquitectónicamente pero completamente desactivado.

## Arquitectura publicitaria

Ver `docs/ADVERTISING_ARCHITECTURE.md` para detalles completos.

- Componente `AdBannerSlot.vue` en `src/components/advertising/`
- Configuración central en `src/services/advertising/adConfig.ts`
- Store reactivo en `src/stores/advertising.ts`
- Servicio noop sin llamadas externas
- Consentimiento provisionial sin formularios reales
- Protección de compilación: build de producción advierte si publicidad activada

## Futura integración con AdMob

La versión gratuita podrá usar un banner adaptativo permanente de Google AdMob. La integración real (después de Capacitor Android) requerirá:

1. **Consentimiento**: implementar UMP SDK compatible con GDPR
2. **Privacidad**: actualizar la política de privacidad
3. **Seguridad de datos**: revisar que no se filtre información sensible
4. **Políticas de Google Play**: cumplir con las normas de publicidad
5. **Test IDs**: usar IDs de prueba de AdMob durante el desarrollo
6. **Adaptive banner**: usar `anchor` para que se adapte al ancho del dispositivo
7. **No integrar Criteo ni mediación** en la primera versión

## Versión sin publicidad

El estado `adsRemoved` permite desactivar completamente la publicidad. Esto se usará para:
- Versión premium sin anuncios
- Modo offline sin publicidad
- Distribución privada sin redes publicitarias

## Icono y branding

- **Icono maestro**: `assets/branding/icon-master.svg` (1024×1024)
- **Favicon web**: `app/public/favicon.svg`
- Para Android se generará desde el icono maestro
