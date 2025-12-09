# Automatización Cypress - Creación de Activos en Fracttal

Este proyecto automatiza el flujo de **creación de activos** en [Fracttal](https://www.fracttal.com/) usando **Cypress con JavaScript**.

---

## Contenido

- [Flujo de Automatización](#flujo-de-automatización)
- [Instalación](#instalación)
- [Ejecución de pruebas](#ejecución-de-pruebas)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Configuración y Variables de Entorno](#configuración-y-variables-de-entorno)
- [Reportes](#reportes)
- [Buenas prácticas](#buenas-prácticas)

---

## Flujo de Automatización

La prueba automatiza la creación de un activo en Fracttal siguiendo los siguientes pasos:

1. **Login en Fracttal**  

2. **Navegar al módulo de Activos**  
   
3. **Crear un nuevo activo**  
   
4. **Validar que el activo se creó correctamente**  

---

## Instalación

1. Clonar el repositorio:

```bash
git clone <https://github.com/valeriard/fracttal-cypress.git>
cd <fracttal-cypress>
```
## Abrir Cypress:
```bash
npx cypress open
```
## Ejecutar todas las pruebas
```bash
npx cypress run
```
## Estructura del proyecto
<img width="577" height="728" alt="image" src="https://github.com/user-attachments/assets/c342ed93-d6b8-4a17-bfc1-bf99e62a9a25" />


## Ejecutar la prueba con variables de entorno
```bash
npx cypress run --env usuario=tu_correo@ejemplo.com,password=tu_password
```

## Problemas y soluciones detectadas

**Interacción con Fracttal en Cypress:**
La aplicación se ejecuta dentro de un iframe, lo que bloquea el acceso directo desde Cypress. Se resolvió utilizando las APIs del sitio web para crear y consultar activos de forma confiable.

**Validación visual con IA:**
Se propone usar Applitools Eyes para automatizar la verificación visual. Un script integrado con su librería permitirá detectar cambios en la interfaz y garantizar que el UI funcione correctamente.

**Author:** Valeria Rivera 

