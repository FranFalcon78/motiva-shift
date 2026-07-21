# Plan de pruebas

## Motor de ciclos

- Fecha de referencia devuelve el primer elemento.
- Día siguiente avanza una posición.
- Fin del ciclo vuelve al inicio.
- Fechas anteriores usan módulo positivo.
- Año bisiesto no desplaza la secuencia.
- Cambio de horario de verano no cambia el número de día.

## Excepciones

- Sustitución prevalece sobre el ciclo.
- Restaurar elimina únicamente la sustitución.
- Festivo sin sustitución conserva el turno calculado.
- Nota vacía se limpia correctamente.

## Persistencia

- Recarga conserva configuración.
- Exportación contiene versión de esquema.
- Importación válida restaura datos.
- Importación inválida no destruye el estado actual.

## Interfaz

- 360 × 800 px sin desbordamiento horizontal.
- Navegación por teclado en diálogos.
- Tema claro y oscuro legibles.
- Textos completos en español e inglés.
- Botones con etiquetas accesibles.
