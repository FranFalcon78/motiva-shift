# Arquitectura técnica

## 1. Stack

- Vue 3 con Composition API y `<script setup>`.
- TypeScript estricto.
- Vite para desarrollo y compilación.
- Pinia para estado de aplicación.
- Vue I18n para traducciones.
- Dexie como capa sobre IndexedDB.
- Vitest para pruebas unitarias.

## 2. Capas

### Dominio — `src/domain`

Contiene tipos, valores por defecto, utilidades de fecha, validación y el motor de cadencias. No debe importar Vue, Pinia, componentes ni APIs del navegador.

### Estado — `src/stores`

Coordina configuración, excepciones, carga inicial y persistencia. Los componentes consumen acciones y estado desde aquí.

### Servicios — `src/services`

Implementa IndexedDB, exportación/importación y otras integraciones externas.

### Presentación — `src/components`

Renderiza la interfaz y emite intenciones. No debe duplicar reglas de cálculo.

### Internacionalización — `src/i18n`

Agrupa mensajes y configuración de idiomas. Los componentes nunca deben contener textos visibles sin traducir, salvo valores introducidos por el usuario.

## 3. Modelo principal

```ts
interface AppConfig {
  schemaVersion: 1
  title: string
  locale: 'es' | 'en'
  theme: 'system' | 'light' | 'dark'
  anchorDate: string
  weekStartsOn: 1
  shifts: ShiftDefinition[]
  cycle: string[]
}
```

Una excepción se guarda por fecha ISO `YYYY-MM-DD` y puede contener sustitución de turno, festivo y nota.

## 4. Regla de cálculo

1. Convertir la fecha objetivo y la fecha de referencia a días UTC.
2. Calcular la diferencia entera en días.
3. Aplicar módulo positivo sobre la longitud del ciclo.
4. Obtener el identificador almacenado en esa posición.
5. Superponer la excepción, si existe.

La aritmética UTC evita errores por cambios de horario de verano.

## 5. Persistencia

La base `motiva-shift` contiene:

- `settings`: una fila con clave `main` y la configuración.
- `overrides`: filas indexadas por fecha.

El store guarda con debounce para no escribir en cada pulsación inmediatamente.

## 6. Preparación para Capacitor

El dominio no depende del navegador. Al incorporar Capacitor:

- IndexedDB puede mantenerse inicialmente.
- La exportación/importación web se sustituirá o complementará con Filesystem y Share.
- El selector de imágenes usará Camera/Photos o un plugin compatible.
- Las notificaciones se añadirán como servicio independiente.
- La publicidad quedará detrás de una interfaz de servicio para poder cambiar de proveedor.

## 7. Preparación para varios perfiles

La versión 0.1 usa una agenda. Para múltiples agendas se añadirá `profileId` a configuración y excepciones sin modificar el algoritmo de ciclo.
