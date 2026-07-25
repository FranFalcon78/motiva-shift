# Motiva Shift

Calendario de turnos rotatorios para dispositivos móviles. Funciona sin conexión, sin cuentas y sin internet.

## Características

- Cadencias completamente configurables
- Horarios, colores y nombres editables
- Varios calendarios guardados
- Festivos, notas y cambios por día
- Español e inglés
- Copia de seguridad local (JSON)
- Tema claro, oscuro y automático
- Colores uniformes por defecto, individuales opcionales
- Diseño mobile-first optimizado para Android
- Arquitectura publicitaria preparada para AdMob (desactivada)

## Desarrollo

```bash
cd app
npm install
npm run dev
```

## Verificación

```bash
npm run check
```

## Android

```bash
cd app
npm run android:sync    # Build web + sync Capacitor
npm run android:open    # Abrir Android Studio
npm run android:debug   # Build APK debug
npm run android:bundle  # Build AAB release
```

## Publicación

Ver `docs/RELEASE_ANDROID.md` y `docs/PLAY_CONSOLE_CHECKLIST.md`.

## Versión

0.4.0 (candidata Android)
