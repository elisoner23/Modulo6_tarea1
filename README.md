# 📚 Estudiantes API

API REST construida con **Node.js** y **Express.js** para administrar una lista de estudiantes almacenada en memoria (array de JavaScript, sin base de datos).

---

## Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior

---

## Instalación y ejecución

```bash
# 1. Clonar o descomprimir el proyecto
cd estudiantes-api

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor
node index.js
```

El servidor quedará escuchando en: `http://localhost:3000`

---

## Endpoints disponibles

| Método   | Endpoint              | Descripción                            | Código de éxito | Código de error     |
|----------|-----------------------|----------------------------------------|-----------------|---------------------|
| `GET`    | `/estudiantes`        | Retorna la lista completa              | `200 OK`        | —                   |
| `GET`    | `/estudiantes/:id`    | Retorna un estudiante por su ID        | `200 OK`        | `404 Not Found`     |
| `POST`   | `/estudiantes`        | Crea un nuevo estudiante               | `201 Created`   | `400 Bad Request`   |
| `PUT`    | `/estudiantes/:id`    | Actualiza un estudiante existente      | `200 OK`        | `404 / 400`         |
| `DELETE` | `/estudiantes/:id`    | Elimina un estudiante por su ID        | `200 OK`        | `404 Not Found`     |

---

## Estructura del cuerpo (Body) para POST y PUT

```json
{
  "nombre": "Ana Pérez",
  "correo": "ana.perez@email.com",
  "nota": 8.5
}
```

> **Campos obligatorios:** `nombre` (string), `correo` (string), `nota` (número entre 0 y 10).

---

## 🔍 Ejemplos de uso con `curl`

### Obtener todos los estudiantes
```bash
curl http://localhost:3000/estudiantes
```

### Obtener estudiante por ID
```bash
curl http://localhost:3000/estudiantes/1
```

### Crear un estudiante
```bash
curl -X POST http://localhost:3000/estudiantes \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Ana Pérez","correo":"ana.perez@email.com","nota":8.5}'
```

### Actualizar un estudiante
```bash
curl -X PUT http://localhost:3000/estudiantes/1 \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Alejandro García R.","correo":"alejandro.garcia@email.com","nota":9.0}'
```

### Eliminar un estudiante
```bash
curl -X DELETE http://localhost:3000/estudiantes/1
```

---

## Estructura del proyecto

```
estudiantes-api/
├── index.js        # Servidor Express con todos los endpoints
├── package.json    # Dependencias del proyecto
└── README.md       # Documentación
```

---

## Tecnologías utilizadas

- **Node.js** — Entorno de ejecución
- **Express.js** — Framework web para la API REST
