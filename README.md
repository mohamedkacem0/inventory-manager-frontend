# Inventory Manager - Frontend

Interfaz para gestionar productos y categorías de inventario, conectada a una API REST propia en Spring Boot.

Portfolio: https://mohamed-hadj-kacem.vercel.app

## Demo en vivo
https://inventory-manager-frontend-three.vercel.app

El backend se apaga cuando nadie lo usa, así que el primer inicio de sesión puede tardar unos 2 minutos.

## Tecnologías
- Angular 22 (standalone components, signals)
- Tailwind CSS
- RxJS
- Desplegado en Vercel

## Funcionalidades
- Registro e inicio de sesión
- Rutas protegidas con guards
- Gestión de categorías (crear, seleccionar, borrar)
- Gestión de productos (crear, listar, borrar, filtrar por categoría)
- Descripción de producto opcional, escrita a mano o generada con IA (botón "Generar con IA")
- Mensajes de error si faltan datos, si la API falla o si se alcanza el límite diario de la IA
- Vuelta automática al login cuando el token caduca
- Adaptado a móvil, con etiquetas para lectores de pantalla
- Interceptor HTTP que añade el token JWT automáticamente a cada petición

## Modo demo
El botón "Ver demo" del login abre la app sin cuenta y con datos de ejemplo. En ese modo, `demo.interceptor.ts` responde a las peticiones con los datos en memoria de `demo.store.ts`, así que no se llama a la API ni a la base de datos. Al recargar la página, los datos vuelven a su estado inicial.

## Instalación local

```bash
git clone https://github.com/mohamedkacem0/inventory-manager-frontend.git
cd inventory-manager-frontend
npm install
npm start
```

Necesitas Node.js 22 (22.22.3 o superior), 24 (24.15 o superior) o 26.

La app arranca en `http://localhost:4200`, apuntando por defecto a un backend en `http://localhost:8080`. El build de producción usa la URL de `src/app/environments/environment.prod.ts`.

## Tests
```bash
npm test
```

Usan respuestas HTTP simuladas, así que no necesitan el backend.

## Descripciones con IA
El frontend solo envía el nombre del producto a la API (con el token JWT). La API es quien llama a Gemini, así que la clave nunca llega al navegador. La descripción generada se puede revisar y cambiar antes de guardar.

## Backend
https://github.com/mohamedkacem0/inventory-manager-backend

### Login
![Login](./Inventory_ScreenShots/login.png)

### Dashboard
![Dashboard](./Inventory_ScreenShots/dashboard.png)
