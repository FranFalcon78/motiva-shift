# Informe de comprobación — Motiva Shift 0.1.0

**Fecha:** 2026-07-21

## Comprobaciones automáticas

Se ejecutó una instalación limpia con `npm ci` y después:

```bash
npm run check
```

Resultado:

- TypeScript / Vue: correcto.
- Vitest: 3 archivos, 12 pruebas superadas.
- Vite production build: correcto.
- Auditoría npm: 0 vulnerabilidades declaradas por npm en la instalación comprobada.

Las pruebas cubren:

- Patrón 2-2-2-6.
- Repetición completa del ciclo.
- Fechas anteriores a la referencia.
- Excepciones de turno.
- Festivos que conservan el turno calculado.
- Diferencias entre días y año bisiesto.
- Cuadrícula mensual de seis semanas.
- Guardado reactivo en IndexedDB.
- Exportación e importación de una copia completa.
- Rechazo de copias JSON malformadas.

## Comprobación de interfaz

Se renderizó la compilación de producción en navegador Chromium con estos tamaños:

- Móvil: 390 × 844.
- Escritorio: 1440 × 1000.

Capturas:

- `screenshots/calendar-mobile-es.png`
- `screenshots/settings-mobile-es.png`
- `screenshots/calendar-desktop-es.png`

## Flujo interactivo probado

1. Abrir el editor del día actual.
2. Sustituir el turno por noche.
3. Marcar festivo.
4. Añadir nombre y nota.
5. Guardar y volver a abrir para comprobar los valores.
6. Restaurar el turno calculado.
7. Crear un segundo calendario.
8. Comprobar que aparecen dos perfiles.
9. Cambiar la interfaz de español a inglés.
10. Confirmar que no aparecen errores JavaScript durante el flujo.

## Pendiente para hitos posteriores

- Pruebas en dispositivos Android físicos.
- Pruebas de Capacitor y Android Studio.
- Lectores de pantalla TalkBack y VoiceOver.
- Pruebas end-to-end integradas en el repositorio.
- Matriz amplia de navegadores y versiones Android.
