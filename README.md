# PPW Angular 21

## Descripción del Proyecto

Se desarrolló una aplicación base utilizando Angular 21 con el objetivo de establecer una estructura inicial limpia, escalable y mantenible.
Este proyecto servirá como punto de partida para el desarrollo incremental de futuros módulos.

---

## Objetivos

Implementar un proyecto Angular funcional que:

- Permita la navegación mediante routing
- Tenga una estructura organizada basada en features
- Sirva como base para futuras ampliaciones sin rehacer la configuración inicial

---

## Archivos modificados

Los siguientes archivos fueron modificados con el objetivo de crear una `home-page` básica.
```bash
src/
 └── app/
     ├── app.config.ts
     ├── app.routes.ts
     ├── app.ts
     └── features/
         └── home/
             └── pages/
                 └── home-page.ts
```

La carpeta `features/` permite organizar el proyecto por módulos funcionales, evitando el crecimiento desordenado.

---

## Tecnologías Utilizadas

- Angular 21
- TypeScript
- SCSS
- Node.js
- PNPM

---

## Instalación y Ejecución

### Requisitos previos

- Node.js versión 18 o superior
- PNPM instalado globalmente
- Angular CLI versión 21 o superior

### Pasos para ejecutar el proyecto

```bash
pnpm install
pnpm start
```

Luego abrir en el navegador:

```
http://localhost:4200
```

---

## Configuración de Rutas

Se implementó un sistema de routing básico:

```typescript
import { Routes } from '@angular/router';
import { HomePage } from './features/home/pages/home-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
```

- `/` → Página principal (HomePage)
- `**` → Redirección a la página principal

Esto evita errores al ingresar rutas inexistentes.

---

## Resultado Esperado

La aplicación muestra una página inicial personalizada con el siguiente contenido:

- **Título:** PPW Angular 21
- **Descripción:** Proyecto incremental listo para crecer

---

## Evidencias

### 1. Versión de Angular CLI
<p align="center"> <img src="evidencias/assets/01-ng-version.png" alt="ng version" width="700"> </p>

### 2. Creación del proyecto con Angular CLI
<p align="center"> <img src="evidencias/assets/01-ng-new.png" alt="ng new" width="700"> </p>

### 3. Página inicial por defecto de Angular
<p align="center"> <img src="evidencias/assets/01-app-inicio.png" alt="app inicio" width="700"> </p>

### 4. Página HomePage personalizada
<p align="center"> <img src="evidencias/assets/01-home-page.png" alt="home page" width="700"> </p>

## Validaciones Realizadas

- Angular CLI instalado correctamente
- Proyecto creado sin errores
- Aplicación ejecutándose en localhost
- Routing funcionando correctamente
- Página de bienvenida reemplazada exitosamente

---

## Conclusión

Se logró establecer una base sólida para el desarrollo de aplicaciones con Angular, aplicando buenas prácticas de organización y configuración inicial.
Esta estructura permitirá escalar el proyecto de forma ordenada en los siguientes módulos.
