# Inventory Manager - Frontend

Interfaz para gestionar productos y categorías de inventario, conectada a una API REST propia en Spring Boot.

## Demo en vivo
https://inventory-manager-frontend-three.vercel.app

## Tecnologías
- Angular (standalone components, signals)
- Tailwind CSS
- RxJS
- Desplegado en Vercel

## Funcionalidades
- Registro e inicio de sesión
- Rutas protegidas con guards
- Gestión de categorías (crear, seleccionar, borrar)
- Gestión de productos (crear, listar, borrar, filtrar por categoría)
- Descripción de producto opcional, escrita a mano o generada con IA (botón "Generar con IA")
- Mensajes de error si la IA no está disponible o se alcanza el límite diario
- Interceptor HTTP que añade el token JWT automáticamente a cada petición

## Modo demo
El botón "Ver demo" del login abre la app sin cuenta y con datos de ejemplo. En ese modo, `demo.interceptor.ts` responde a las peticiones con los datos en memoria de `demo.store.ts`, así que no se llama a la API ni a la base de datos. Al recargar la página, los datos vuelven a su estado inicial.

## Instalación local

```bash
git clone https://github.com/mohamedkacem0/inventory-manager-frontend.git
cd inventory-manager-frontend
npm install
ng serve
```

La app arranca en `http://localhost:4200`, apuntando por defecto a un backend en `http://localhost:8080`. El build de producción usa la URL de `src/app/environments/environment.prod.ts`.

## Descripciones con IA
El frontend solo envía el nombre del producto a la API (con el token JWT). La API es quien llama a Gemini, así que la clave nunca llega al navegador. La descripción generada se puede revisar y cambiar antes de guardar.

## Backend
https://github.com/mohamedkacem0/inventory-manager-backend

### Login
![Login](./Inventory_ScreenShots/login.png)

### Dashboard
![Dashboard](./Inventory_ScreenShots/dashboard.png)
