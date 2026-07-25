# Guía de publicación Android — Motiva Shift

## Requisitos previos

### Software necesario
- **Android Studio** (Hedgehog o posterior): https://developer.android.com/studio
- **JDK 21**: incluido con Android Studio o独立安装
- **Android SDK Platform 36**: instalar desde Android Studio → SDK Manager
- **Android SDK Build-Tools 36.0.0**: instalar desde SDK Manager
- **Node.js 22.18+**: ya instalado
- **npm**: ya instalado

### Verificar instalación
```bash
java -version          # Debe mostrar OpenJDK 21+
sdkmanager --list      # Debe mostrar platforms;android-36
```

## Proceso de compilación

### 1. Preparar el proyecto
```bash
cd app
npm ci                 # Instalar dependencias exactas
npm run check          # Typecheck + tests + build web
```

### 2. Sincronizar con Capacitor
```bash
npm run build          # Generar dist/
npx cap sync android   # Copiar assets web a Android
```

### 3. Abrir en Android Studio
```bash
npx cap open android
# O abrir directamente: app/android/
```

### 4. Probar en dispositivo
1. Conectar teléfono con depuración USB activada
2. Seleccionar el dispositivo en Android Studio
3. Hacer clic en ▶ Run
4. Verificar que la app funciona correctamente

### 5. Generar clave de carga (una sola vez)
1. Android Studio → Build → Generate Signed Bundle / APK
2. Seleccionar "Android App Bundle"
3. Crear nueva keystore:
   - Keystore path: `keystore/upload.jks`
   - Password: (guardar en keystore.properties)
   - Alias: (guardar en keystore.properties)
4. Guardar `keystore.properties` (NO commitear)
5. Copiar `keystore.properties.example` como referencia

### 6. Generar AAB firmado
```bash
# Opción A: desde línea de comandos
cd app/android
export JAVA_HOME=/path/to/jdk-21
./gradlew bundleRelease

# Opción B: desde Android Studio
# Build → Generate Signed Bundle / APK → Android App Bundle
```

El AAB se genera en:
```
app/android/app/build/outputs/bundle/release/app-release.aab
```

### 7. Subir a Google Play
1. Abrir Google Play Console
2. Seleccionar la app
3. Producción → Crear nueva versión
4. Subir el AAB
5. Completar datos de la versión
6. Enviar para revisión

## Tipos de compilación

| Tipo | Comando | Uso |
|------|---------|-----|
| Debug APK | `./gradlew assembleDebug` | Desarrollo y pruebas |
| Release APK | `./gradlew assembleRelease` | Pruebas de firma |
| AAB Release | `./gradlew bundleRelease` | Publicación en Play Store |

## Ubicación de artefactos

```
app/android/app/build/outputs/
├── apk/debug/app-debug.apk
├── apk/release/app-release.apk
└── bundle/release/app-release.aab
```

## Firma

- **DEBUG**: usa el keystore de debug automático de Android Studio
- **RELEASE**: usa keystore configurado en `keystore.properties`
- **PLAY APP SIGNING**: Google gestiona la firma final (recomendado)

## Notas importantes

- Cada subida a Play Store requiere incrementar `versionCode` (entero)
- `versionName` es descriptivo y puede repetirse
- No commitear `.jks`, `.keystore`, `keystore.properties` ni `local.properties`
- Usar siempre IDs de prueba de AdMob durante el desarrollo
