# Especificación de producto — Motiva Shift

## 1. Visión

Motiva Shift permite a cualquier persona con horarios rotatorios saber qué trabaja cada día, modificar excepciones y consultar su agenda sin depender de una empresa, sindicato o sistema central. Debe servir para seguridad, emergencias, sanidad, transporte, industria, hostelería y cualquier otro sector con ciclos repetitivos.

## 2. Problema

Los calendarios convencionales describen eventos sueltos, pero no representan bien ciclos como 2 tardes, 2 mañanas, 2 noches y 6 descansos. Muchos trabajadores mantienen hojas impresas, imágenes o cálculos manuales que se vuelven difíciles de actualizar ante cambios, festivos o servicios extraordinarios.

## 3. Propuesta de valor

- Definir cualquier secuencia de turnos.
- Elegir una fecha fiable como día 1 del ciclo.
- Calcular automáticamente años completos hacia pasado y futuro.
- Corregir días concretos sin romper el patrón.
- Personalizar nombres, horarios, colores e identidad.
- Mantener los datos disponibles sin conexión.

## 4. Usuarios principales

- Fuerzas y cuerpos de seguridad.
- Personal sanitario y de emergencias.
- Bomberos y protección civil.
- Transporte, logística e industria.
- Hostelería, vigilancia y servicios 24 horas.
- Familias que necesitan comparar calendarios laborales.

La aplicación no debe presentarse como producto oficial de ninguno de estos colectivos.

## 5. Alcance de la versión 0.1

### 5.1 Calendarios

- Crear, duplicar, seleccionar y eliminar calendarios.
- Cada calendario contiene título, organización, fecha de referencia, color principal, tipos de turno, ciclo y excepciones.
- La versión 0.1 muestra un calendario activo cada vez.

### 5.2 Tipos de turno

Cada tipo contiene:

- Identificador interno.
- Nombre por idioma.
- Abreviatura por idioma.
- Hora inicial.
- Hora final.
- Color.
- Indicador de descanso.

Las horas vacías son válidas para descansos. Una hora final menor que la inicial representa un turno que cruza medianoche.

### 5.3 Cadencia

- Secuencia de uno o más días que se repite indefinidamente.
- Cada elemento referencia un tipo de turno.
- El usuario puede añadir, retirar y reordenar días.
- El cálculo usa la diferencia de días respecto a `anchorDate` y módulo positivo por la longitud del ciclo.

### 5.4 Excepciones

Un día puede:

- Mantener el turno calculado.
- Sustituirlo por otro tipo de turno.
- Marcarse como festivo conservando o sustituyendo el turno.
- Contener una nota.
- Restaurarse eliminando la excepción.

### 5.5 Interfaz

- Calendario mensual.
- Navegación entre meses y retorno a hoy.
- Resumen del turno de hoy y próximo turno de trabajo.
- Leyenda de colores y horarios.
- Tema claro, oscuro o automático.
- Densidad cómoda o compacta.
- Inicio de semana en lunes o domingo.

### 5.6 Idiomas

- Español e inglés en la primera versión.
- Ningún texto de interfaz debe quedar hardcodeado fuera de i18n.
- El modelo admite claves de idioma adicionales.
- El diseño debe prepararse para escritura RTL.

### 5.7 Persistencia

- IndexedDB local.
- Copia de seguridad JSON descargable.
- Importación validada.
- Sin cuenta, servidor o nube en la versión 0.1.

## 6. Fuera de alcance de la versión 0.1

- Superposición simultánea de varios calendarios.
- Sincronización entre dispositivos.
- Calendarios compartidos o multiusuario.
- Widget Android y notificaciones.
- Integración con Google Calendar.
- Imágenes, logotipos y fondos personalizados.
- Cálculo de nómina, nocturnidad o complementos.
- Publicidad, afiliación o patrocinadores.
- Capacitor y proyecto Android.

## 7. Requisitos no funcionales

- Cálculo determinista y probado.
- Uso cómodo desde 320 px.
- Funcionamiento sin conexión para funciones esenciales.
- Inicio rápido y sin registro.
- Accesibilidad mediante teclado, foco visible y etiquetas ARIA.
- Datos exportables por el usuario.
- Arquitectura preparada para migraciones.

## 8. Criterios de aceptación principales

1. Con fecha de referencia 2026-01-01 y patrón T, T, M, M, N, N, L×6, el 2026-01-13 vuelve a ser T.
2. El 2025-12-31 se calcula como el último día del ciclo, sin índice negativo.
3. Cambiar el 2026-01-01 a noche no cambia el cálculo del 2026-01-13.
4. Un día marcado festivo puede seguir mostrando su turno calculado.
5. Recargar el navegador conserva configuración y excepciones.
6. Exportar, restablecer e importar recupera los datos.
7. Cambiar a inglés traduce la interfaz sin perder nombres personalizados.
