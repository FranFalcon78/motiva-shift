# Reglas de desarrollo

## Objetivo

Mantener Motiva Shift legible, comprobable y fácil de continuar con ChatGPT, MiMo Code o Codex.

## Reglas obligatorias

1. Leer la especificación y arquitectura antes de cambiar código.
2. No codificar patrones profesionales como reglas fijas.
3. Mantener la lógica de fechas en `src/domain`.
4. Usar fechas civiles ISO `YYYY-MM-DD`; no persistir objetos `Date`.
5. Añadir pruebas cuando cambie el motor de turnos.
6. No introducir texto visible sin una clave de traducción.
7. No añadir dependencias sin justificarlo en el commit o changelog.
8. No almacenar datos personales en servicios remotos durante esta fase.
9. Evitar componentes de más de aproximadamente 300 líneas; dividir por responsabilidad.
10. Ejecutar `npm run check` antes de considerar terminado un cambio.

## Convenciones

- Nombres de archivos de componentes en PascalCase.
- Utilidades y servicios en camelCase.
- Tipos explícitos en fronteras de módulos.
- Acciones destructivas con confirmación.
- Botones táctiles de al menos 44 × 44 px cuando sea posible.
- CSS con propiedades lógicas para facilitar RTL en el futuro.

## Git

Ejemplos de commits:

```text
feat: add editable cycle sequence
fix: calculate dates before anchor correctly
test: cover negative cycle offsets
docs: update Android roadmap
```

Cada commit debe representar un cambio coherente y ejecutable.
