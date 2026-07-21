# Especificación de producto — Motiva Shift

## 1. Visión

Motiva Shift permite que cualquier trabajador con turnos rotatorios configure una cadencia, indique una fecha conocida del ciclo y obtenga automáticamente su agenda laboral pasada y futura.

El producto está pensado inicialmente para seguridad, sanidad, emergencias, transporte, industria y servicios, pero no debe depender de una profesión concreta.

## 2. Problema que resuelve

Los calendarios generales no entienden secuencias como:

- dos tardes;
- dos mañanas;
- dos noches;
- seis días libres.

Tampoco suelen permitir cambiar un día sin destruir el patrón base. Motiva Shift separa el ciclo recurrente de las excepciones puntuales.

## 3. Principios

- **Universal:** ninguna cadencia se codifica como regla fija.
- **Local primero:** la agenda funciona sin conexión.
- **Fácil de entender:** el usuario debe reconocer su turno en segundos.
- **Editable:** nombres, horarios, colores y secuencia son configurables.
- **No destructivo:** una excepción no modifica el patrón original.
- **Internacionalizable:** ningún texto de interfaz debe quedar incrustado en componentes.
- **Preparado para móvil:** controles táctiles, lectura clara y diseño responsive.

## 4. Usuarios objetivo

- Fuerzas y cuerpos de seguridad.
- Personal sanitario.
- Bomberos y emergencias.
- Transporte y logística.
- Industria y mantenimiento.
- Hostelería y servicios.
- Familias que necesitan comparar turnos.

## 5. Alcance de la versión 0.1

### 5.1 Calendario

- Vista mensual.
- Navegación al mes anterior, siguiente y actual.
- Semana de lunes a domingo.
- Identificación visual del día actual.
- Días de meses contiguos atenuados.
- Leyenda de tipos de turno.

### 5.2 Tipos de turno

Cada tipo contiene:

- identificador estable;
- nombre visible;
- abreviatura;
- hora de inicio;
- hora de fin;
- color;
- indicador de trabajo o descanso.

### 5.3 Cadencia

- Secuencia de uno o más identificadores de turno.
- Longitud libre.
- Fecha de referencia que corresponde al primer elemento.
- Cálculo válido tanto hacia el futuro como hacia el pasado.

### 5.4 Excepciones

En una fecha concreta el usuario puede:

- sustituir el turno calculado;
- restaurar el turno del ciclo;
- marcar o desmarcar festivo;
- añadir una nota.

### 5.5 Configuración

- Título de la agenda.
- Idioma español o inglés.
- Tema claro, oscuro o automático.
- Edición de tipos de turno.
- Edición de la secuencia.
- Restablecimiento del ejemplo inicial.

### 5.6 Datos

- Guardado automático local.
- Exportación de copia JSON.
- Importación validada de copia JSON.
- Borrado/restablecimiento mediante acción explícita.

## 6. Fuera del alcance de la versión 0.1

- Cuenta de usuario.
- Sincronización en nube.
- Calendarios compartidos.
- Varios perfiles simultáneos.
- Imágenes y logotipos personalizados.
- Widget de Android.
- Notificaciones.
- Integración con Google Calendar.
- Publicidad y afiliación.
- Compra para retirar anuncios.
- Capacitor y proyecto Android.

Estas funciones están contempladas en la arquitectura y en el roadmap, pero no deben incorporarse antes de estabilizar el motor y la edición básica.

## 7. Ejemplo inicial

La configuración de demostración usa:

1. Tarde — 14:00 a 22:00.
2. Tarde — 14:00 a 22:00.
3. Mañana — 06:00 a 14:00.
4. Mañana — 06:00 a 14:00.
5. Noche — 22:00 a 06:00.
6. Noche — 22:00 a 06:00.
7. Libre.
8. Libre.
9. Libre.
10. Libre.
11. Libre.
12. Libre.

Es únicamente una plantilla editable.

## 8. Criterios de aceptación de la versión 0.1

- El mismo ciclo produce resultados correctos en fechas anteriores y posteriores a la referencia.
- Cambiar la fecha de referencia realinea todo el calendario.
- Modificar un día no altera los demás.
- Recargar el navegador conserva la configuración.
- Exportar, restablecer e importar recupera el estado anterior.
- La interfaz se puede utilizar a 360 px de ancho sin desplazamiento horizontal.
- El cambio de idioma actualiza todos los textos de interfaz.
- `npm run check` termina sin errores.
