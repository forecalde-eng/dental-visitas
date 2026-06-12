# 🦷 Registro de Visitas — Centro Odontológico

Aplicación full-stack para registrar y consultar las visitas de pacientes de un centro odontológico.

- **Backend:** Express + Supabase
- **Frontend:** Angular 17 (standalone, formularios reactivos)

## Estructura

```
dental-visitas/
├── backend/        # API REST (Express + Supabase)
│   ├── server.js
│   └── .env
├── frontend/       # SPA Angular 17
└── README.md
```

## Requisitos previos

- Node.js 18+ y npm
- La tabla `visitas` ya existe en Supabase con las columnas:
  `id` (uuid), `nombre` (varchar), `motivo` (text), `created_at` (timestamptz)

## Backend

La API expone dos endpoints sobre la tabla `visitas`:

| Método | Ruta        | Descripción                                                        |
|--------|-------------|--------------------------------------------------------------------|
| GET    | `/visitas`  | Devuelve todas las visitas ordenadas por `created_at` descendente. |
| POST   | `/visitas`  | Inserta `{ nombre, motivo }`. Valida campos; responde 400 si faltan. |

CORS está habilitado únicamente para `http://localhost:4200`.

### Cómo correrlo

```bash
cd backend
npm install        # solo la primera vez
node server.js
```

El servidor queda escuchando en **http://localhost:3000**.

> Las credenciales de Supabase y el puerto se leen desde `backend/.env`.

## Frontend

Aplicación Angular con dos componentes:

- **registro-visita:** formulario reactivo con campos `nombre` y `motivo` (ambos obligatorios).
  Muestra errores de validación y un mensaje de éxito en verde durante 3 segundos tras registrar.
- **lista-visitas:** tabla con todas las visitas; se recarga automáticamente tras cada registro.

### Cómo correrlo

```bash
cd frontend
npm install        # solo la primera vez
ng serve
```

La aplicación queda disponible en **http://localhost:4200**.

> Si no tienes Angular CLI global, usa `npx ng serve` en lugar de `ng serve`.

## Uso

1. Levanta el **backend** (`cd backend && node server.js`).
2. Levanta el **frontend** (`cd frontend && ng serve`).
3. Abre **http://localhost:4200** en el navegador.
4. Completa el formulario y registra la visita: aparecerá el mensaje de éxito y la
   tabla de la derecha se actualizará automáticamente.
