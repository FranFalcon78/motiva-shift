# Plan de pruebas manuales — Motiva Shift v0.4.0

## Preparación
- [ ] Instalar APK en dispositivo Android real
- [ ] Verificar que la app abre sin errores
- [ ] Verificar que el spinner de carga desaparece y se muestra la pantalla principal

## 1. Instalación limpia
- [ ] La app se instala sin errores
- [ ] La app abre y muestra la pantalla de inicio
- [ ] El calendario de demostración se carga correctamente
- [ ] Los turnos M, T, N, L se muestran con colores uniformes

## 2. Pantalla de inicio
- [ ] Muestra el turno actual con abreviatura, nombre y horario
- [ ] Muestra la fecha completa
- [ ] Muestra el próximo cambio de turno
- [ ] Muestra los próximos 7 días
- [ ] Los festivos se marcan con franja diagonal
- [ ] Las notas se marcan con estrella

## 3. Calendario
- [ ] Navegación entre meses funciona
- [ ] Botón "Hoy" vuelve al mes actual
- [ ] Cada celda muestra número + abreviatura
- [ ] Hoy está resaltado con borde azul
- [ ] Días fuera del mes están atenuados
- [ ] Leyenda muestra todos los turnos con horarios
- [ ] Sin desplazamiento horizontal

## 4. Editor de día
- [ ] Pulsar un día abre el panel inferior
- [ ] Muestra el turno calculado
- [ ] Permite sustituir el turno
- [ ] Permite marcar como festivo
- [ ] Permite añadir nota
- [ ] Botón Guardar funciona
- [ ] Botón Restaurar funciona
- [ ] Escape cierra el panel
- [ ] Tocar el fondo cierra el panel

## 5. Configuración
- [ ] Todas las secciones de acordeón abren y cierran
- [ ] "Mis calendarios": crear, duplicar, eliminar
- [ ] "Identidad": editar título, organización, fecha, color
- [ ] "Tipos de turno": expandir, editar nombre, sigla, horario, color
- [ ] "Cadencia": reordenar, añadir, quitar días
- [ ] "Apariencia": cambiar idioma, tema, densidad, colores individuales
- [ ] "Datos": exportar, importar, restablecer
- [ ] Sin desplazamiento horizontal en ninguna sección

## 6. Cadencia de turnos
- [ ] Cada posición se muestra en dos filas (selector + botones)
- [ ] Botones Subir, Bajar, Quitar funcionan
- [ ] Botones tienen al menos 44×44 px
- [ ] Selector ocupa el ancho disponible
- [ ] Sin desplazamiento horizontal
- [ ] Ciclos largos (12+ días) no rompen el diseño

## 7. Cambio de idioma
- [ ] Cambiar a inglés traduce toda la interfaz
- [ ] Cambiar a español restaura los textos
- [ ] Los nombres personalizados de turnos se conservan

## 8. Tema oscuro
- [ ] Activar tema oscuro cambia la apariencia
- [ ] Todos los textos son legibles
- [ ] Los bordes y sombras se adaptan
- [ ] El calendario se ve correctamente

## 9. Persistencia
- [ ] Cerrar y reabrir la app conserva los datos
- [ ] Los cambios de configuración se guardan
- [ ] Las excepciones de días se mantienen

## 10. Exportación e importación
- [ ] Exportar genera un archivo JSON válido
- [ ] Importar restaura los datos correctamente
- [ ] Restablecer vuelve a los datos de demostración

## 11. Funcionamiento sin internet
- [ ] La app funciona completamente sin conexión
- [ ] No hay errores de red en consola

## 12. Información
- [ ] Muestra la versión 0.4.0
- [ ] Lista de características correcta
- [ ] Enlace a política de privacidad funciona
- [ ] Enlace de soporte abre correo

## 13. Publicidad
- [ ] No hay espacios publicitarios visibles
- [ ] No hay banners, intersticiales ni popups
- [ ] El componente AdBannerSlot no ocupa espacio

## 14. Seguridad
- [ ] No hay logs sensibles en la app
- [ ] No hay rutas locales expuestas
- [ ] No hay claves o tokens visibles
- [ ] allowBackup está desactivado

## 15. Rendimiento
- [ ] La app arranca en menos de 3 segundos
- [ ] La navegación entre pantallas es fluida
- [ ] El calendario se desplaza suavemente
- [ ] No hay saltos de diseño al abrir/cerrar paneles
