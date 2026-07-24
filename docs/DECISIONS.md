# Registro de decisiones

## ADR-001 — Vue + TypeScript + Vite

**Fecha:** 2026-07-21  
**Estado:** aceptada

Se elige una aplicación web móvil-first para acelerar el desarrollo y reutilizar el mismo código dentro de Capacitor. Vue ofrece componentes claros, TypeScript protege el modelo y Vite proporciona desarrollo y compilación rápidos.

## ADR-002 — Capacitor después de estabilizar la web

**Fecha:** 2026-07-21  
**Estado:** aceptada

No se instala Capacitor en la versión 0.1. Primero se valida motor, persistencia e interfaz en navegador. Esto evita mezclar problemas de producto con configuración Android demasiado pronto.

## ADR-003 — IndexedDB mediante Dexie

**Fecha:** 2026-07-21  
**Estado:** aceptada

Los datos se guardan localmente y sin cuenta. Dexie simplifica operaciones y futuras migraciones respecto al uso directo de IndexedDB.

## ADR-004 — Router hash

**Fecha:** 2026-07-21  
**Estado:** aceptada

Se usa historial hash para que la aplicación funcione en alojamiento estático y en un contenedor móvil sin reglas de reescritura del servidor.

## ADR-005 — Excepción separada de la cadencia

**Fecha:** 2026-07-21  
**Estado:** aceptada

Un cambio puntual se guarda por fecha y nunca modifica el ciclo. Festivo y nota son propiedades independientes del turno, por lo que un usuario puede trabajar en festivo.
