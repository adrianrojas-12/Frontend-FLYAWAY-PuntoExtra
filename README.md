# Fly Away ✈️ - Frontend (Laboratorio Semana 14)

Este es el frontend construido con **React + TypeScript + Vite** para la API del sistema de reserva de vuelos Fly Away. Desarrollado como parte del Laboratorio de la Semana 14.

## 🚀 Funcionalidades Implementadas

Se cubrieron todos los requisitos obligatorios (**must have**) y los adicionales (**nice to have**):
- **Registro de usuarios:** Validación de campos y manejo de errores del backend.
- **Login de usuarios:** Autenticación con JWT guardado en `localStorage`.
- **Búsqueda de vuelos:** Búsqueda por número de vuelo, aerolínea y filtros de fecha.
- **Reserva de vuelos:** Opción para reservar (solo autenticados) descontando los asientos disponibles.
- **Mis Reservas:** Panel privado donde el usuario puede ver el detalle de los vuelos que ha reservado.
- **Navegación protegida:** Rutas seguras y barra de navegación inteligente que muestra el nombre del usuario y botón de cerrar sesión.

## 🛠️ Requisitos Previos

1. **Node.js** instalado en tu computadora.
2. **Backend Fly Away (Spring Boot)**: Debe estar compilado y ejecutándose localmente en el puerto `8080` antes de iniciar el frontend.

## ⚙️ Cómo ejecutar el proyecto

1. Abre una terminal y ubícate en la carpeta del proyecto frontend.
2. Instala las dependencias necesarias:
   npm install