# Checklist — Google Play Console

## 1. Cuenta de desarrollador
- [ ] Crear cuenta de desarrollador en Google Play Console (25 USD, pago único)
- [ ] Verificar identidad si corresponde
- [ ] Decidir cuenta personal u organización

## 2. Crear la aplicación
- [ ] Nombre: **Motiva Shift**
- [ ] Paquete: **studio.motiva.shift**
- [ ] Idioma principal: **Español**
- [ ] Tipo: **Aplicación**
- [ ] Categoría: **Productividad**
- [ ] Gratuito: **Sí**
- [ ] Contiene anuncios: **No** (versión 0.4.0)
- [ ] Acceso restringido: **No**
- [ ] Inicio de sesión: **No requerido**

## 3. Clasificación de contenido
- [ ] Completar cuestionario de clasificación
- [ ] Contenido: Sin contenido sensible
- [ ] Público objetivo: **Adultos trabajadores**
- [ ] No dirigida a menores

## 4. Datos de contacto
- [ ] Correo de soporte: **support@motiva.studio**
- [ ] Web: **https://motiva.studio/**
- [ ] Política de privacidad: **https://franfalcon78.github.io/motiva-shift/privacy-policy/**

## 5. Seguridad de los datos
- [ ] ¿Recopila datos del usuario? **No**
- [ ] ¿Se comparten datos con terceros? **No**
- [ ] ¿Se cifran los datos? **Sí** (IndexedDB local)
- [ ] ¿Se puede solicitar eliminación? **Sí** (restablecer app o desinstalar)
- [ ] Política de privacidad: **URL proporcionada**

## 6. Firma
- [ ] Activar Play App Signing (recomendado)
- [ ] Generar keystore de carga con Android Studio
- [ ] Subir keystore de upload a Play Console

## 7. Recursos gráficos
- [ ] Icono de Play 512×512
- [ ] Feature graphic 1024×500
- [ ] Mínimo 2 capturas (recomendado 4)
- [ ] Verificar `store-listing/GRAPHICS_CHECKLIST.md`

## 8. Contenido de la tienda
- [ ] Nombre corto (30 caracteres)
- [ ] Descripción completa (4000 caracteres)
- [ ] Notas de la versión 0.4.0
- [ ] Textos alternativos para capturas
- [ ] Verificar `store-listing/es-ES/` y `store-listing/en-US/`

## 9. Pruebas internas
- [ ] Subir AAB a track "Pruebas internas"
- [ ] Añadir testers (hasta 100)
- [ ] Verificar en 3-5 dispositivos reales
- [ ] Comprobar: instalación, persistencia, rotación, batería

## 10. Revisión previa al lanzamiento
- [ ] Revisar informe de pruebas de Play Console
- [ ] Corregir advertencias críticas
- [ ] Verificar que la app cumple las políticas

## ⚠️ Advertencia importante
Si la cuenta de Google Play fue creada **después del 13 de noviembre de 2023**, puede ser obligatorio realizar una **prueba cerrada** con al menos **12 participantes inscritos** durante **14 días consecutivos** antes de solicitar acceso a producción.

## 11. Lanzamiento
- [ ] Subir AAB a track "Producción"
- [ ] Seleccionar países/regiones
- [ ] Enviar para revisión (1-7 días)
- [ ] Monitorear reviews y crashes
