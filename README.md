# Actividad 2.6: Exploración de JavaScript en Backend + Cheerio

## Objetivo del Proyecto
Este proyecto consiste en un backend desarrollado en Node.js y Express que integra la librería Cheerio para realizar el procesamiento de estructuras HTML en el servidor, permitiendo extraer información específica de forma automatizada y estructurada.

## Estructura de Carpetas (Arquitectura por Capas)
- `src/controllers/`: Gestión de las peticiones HTTP y códigos de estado de respuesta (200/404/500).
- `src/routes/`: Definición de los endpoints y rutas accesibles de la aplicación.
- `src/services/`: Lógica de negocio y extracción de datos mediante selectores de Cheerio.
- `server.js`: Archivo principal que inicializa y arranca el servidor Express.

## Requisitos e Instalación
1. Clonar o descargar el repositorio de GitHub.
2. Abrir la terminal en la raíz del proyecto e instalar las dependencias ejecutando:
   ```bash
   npm install