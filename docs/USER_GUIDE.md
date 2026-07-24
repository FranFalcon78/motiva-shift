# Motiva Shift — Guía de uso

## ¿Qué es Motiva Shift?

Motiva Shift es una aplicación de calendario para personas con turnos rotatorios. Te dice qué trabajas cada día sin que tengas que calcular nada. Funciona sin conexión, sin cuentas y sin internet.

---

## Pantalla de Inicio

Al abrir la app ves de inmediato:

- **Tu turno de hoy**: la letra (M, T, N o L), el nombre y el horario.
- **Próximo cambio**: cuándo cambias de turno y a cuál.
- **Próximos días**: los siguientes 7 días con su letra de turno.

Todo en una sola vista, sin tocar nada.

---

## Calendario

Pulsa **Calendario** en la barra inferior para ver el mes completo.

- Cada día muestra el **número** y la **letra del turno** (M, T, N o L).
- Si hay una **nota** en un día, aparece una estrella (★).
- Los **festivos** se marcan con una franja diagonal ambar sobre toda la celda.
- Los días fuera del mes actual aparecen atenuados.
- **Hoy** tiene un borde azul y el número en fondo azul.
- Pulsa cualquier día para ver detalles o editarlo.

### Navegación

- Flechas **<** y **>** para cambiar de mes.
- Botón **Hoy** para volver al mes actual.

---

## Editor de día

Al pulsar un día se abre un panel desde abajo con:

- El **turno calculado** por el ciclo.
- Opción de **sustituir** ese día por otro turno.
- Opción de marcar como **festivo**.
- Campo de **nota** libre (servicio extraordinario, formación, cambio…).
- Botón **Guardar** o **Restaurar** (vuelve al turno calculado).

---

## Configuración

Pulsa **Configurar** para personalizar todo. Las secciones son:

### Mis calendarios

- Seleccionar entre varios calendarios guardados.
- Crear uno nuevo o duplicar el actual.
- Eliminar un calendario (siempre debe quedar al menos uno).

### Identidad

- **Título**: nombre del calendario (ej: "Turno Policía Local").
- **Empresa**: organización o unidad.
- **Fecha del día 1**: la fecha de referencia para el cálculo del ciclo.
- **Color principal**: color accent de la app.

### Tipos de turno

Cada tipo de turno tiene:

- **Abreviatura** en español e inglés (M, T, N, L…).
- **Horario**: hora de inicio y fin (los descansos no tienen horario).
- **Color**: solo se usa si activas "Colores individuales".
- **Es descanso**: marca si es día libre.

Para editar un turno, pulsa sobre él para expandirlo.

### Cadencia

- Cada fila es un día del ciclo que se repite indefinadamente.
- Cambia el turno de cualquier día con el desplegable.
- **Subir/Bajar** para reordenar.
- **Quitar** para eliminar un día.
- **Añadir día** al final.
- **Vista previa** scrollable de cómo se ve el ciclo.

Puedes aplicar el patrón americano de demostración (2-2-2-6) con un botón.

### Apariencia

- **Idioma**: Español o English.
- **Tema**: Claro, Oscuro o Según el dispositivo.
- **Primer día de la semana**: Lunes o Domingo.
- **Densidad**: Cómoda o Compacta.
- **Mostrar horarios**: activar/desactivar horas en el calendario.
- **Colores individuales**: cuando está desactivado, todos los turnos de trabajo comparten el mismo color y todos los descansos comparten un color neutro. Actívalo si quieres un color diferente para mañana, tarde y noche.

### Datos

- **Exportar**: descarga una copia de seguridad en JSON.
- **Importa**: carga una copia desde otro dispositivo.
- **Restablecer**: vuelve a los datos de demostración.

---

## Información

Pulsa **Información** para ver:

- Versión de la app.
- Lista de funciones incluidas.
- Próximas etapas.
- Aviso de privacidad.
- Aviso legal.

---

## Letras de turno

| Letra | Significado |
|-------|-------------|
| **M** | Mañana |
| **T** | Tarde |
| **N** | Noche |
| **L** | Libre / Descanso |

Estas letras son las que ves en el calendario y en la pantalla de inicio.

---

## Datos y privacidad

- Todo se guarda **en tu dispositivo** (IndexedDB).
- **No hay cuenta**, no hay servidor, no hay internet necesario.
- Puedes **exportar** una copia JSON y **importarla** en otro dispositivo.
- No se envía ningún dato a terceros.

---

## Consejos

1. **Elige bien tu fecha de referencia**: debe ser un día del que sepas con certeza qué turno te tocó.
2. **Usa festivos** para días señalados: no cambian el turno calculado.
3. **Las notas** sirven para anotar cambios puntuales, servicios extraordinarios, etc.
4. **Exporta Regularmente**: si cambias de teléfono, la copia JSON te permite recuperar todo.
5. **Colores individuales**: actívalo si necesitas distinguir visualmente entre mañana, tarde y noche.
