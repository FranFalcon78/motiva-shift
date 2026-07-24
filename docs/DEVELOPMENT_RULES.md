# Reglas de desarrollo

## Trabajo por tareas pequeñas

Cada solicitud debe describir un resultado verificable. Evitar prompts como “mejora toda la aplicación”. Preferir:

```text
Añade una vista anual que reutilice shiftEngine, mantenga el selector de calendario y tenga pruebas para años bisiestos.
```

## Ciclo recomendado

1. Crear rama Git.
2. Leer especificación y arquitectura.
3. Implementar el cambio más pequeño completo.
4. Añadir o actualizar pruebas.
5. Ejecutar `npm run check`.
6. Revisar móvil, escritorio, claro y oscuro.
7. Actualizar `CHANGELOG.md`.
8. Hacer commit.

## Convenciones

- Código y nombres internos en inglés.
- Interfaz siempre mediante i18n.
- Fechas de dominio como `YYYY-MM-DD`.
- Marcas temporales como ISO 8601.
- Identificadores opacos generados con `createId`.
- Colores como hexadecimal de seis dígitos en la interfaz actual.

## Dependencias

Antes de añadir una dependencia:

- Confirmar que resuelve un problema real.
- Revisar licencia y mantenimiento.
- Evaluar tamaño del paquete.
- Evitar SDK que recopilen datos en segundo plano.
- Documentar el motivo en `DECISIONS.md` si afecta arquitectura.

## Privacidad

No introducir:

- Cuentas.
- Analítica.
- Publicidad.
- Crash reporting externo.
- Carga de imágenes a servidores.
- Sincronización en nube.

sin actualizar producto, privacidad, consentimiento y ficha de Play Store.

## Revisión manual mínima

- Navegar seis meses hacia delante y atrás.
- Editar fecha de referencia y comprobar el cambio inmediato.
- Añadir y retirar un día del ciclo.
- Cambiar un día, marcar festivo y restaurarlo.
- Crear y eliminar un segundo calendario.
- Recargar y verificar persistencia.
- Exportar, restablecer e importar.
- Cambiar español/inglés.
- Cambiar tema claro/oscuro.
- Probar ancho de 320, 390, 768 y 1280 px.
