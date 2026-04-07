# Prompt Inventory

Servidor de prompts para aplicaciones en producción. Permite centralizar y editar prompts en markdown sin necesidad de redeploy.

## El problema que resuelve

Cuando una app en producción tiene prompts hardcodeados, cualquier cambio requiere modificar el código y volver a deployar. Prompt Inventory desacopla los prompts de la app: el servidor los sirve vía HTTP y la app los consume en runtime. Cambiar un prompt es tan simple como editarlo en la UI.

## Cómo funciona

- **UI admin** (`/`) — interfaz para crear, editar y eliminar prompts
- **API pública** (`GET /api/prompts/:slug`) — endpoint que devuelve el contenido del prompt en texto plano (markdown), protegido por API key

Las apps en producción consumen el endpoint así:

```ts
const res = await fetch(`${process.env.PROMPT_SERVER_URL}/api/prompts/mi-prompt`, {
  headers: { 'x-api-key': process.env.PROMPT_API_KEY },
})
const prompt = await res.text()
```

## Setup

### Requisitos

- Node.js 18+
- MongoDB (local o en la nube)

### Instalación

```bash
git clone https://github.com/marcosm121/Prompt-Inventory.git
cd Prompt-Inventory
npm install
```

### Variables de entorno

Crear `.env.local` en la raíz del proyecto:

```
MONGODB_URI=mongodb://localhost:27017/prompt-inventory
API_KEY=tu-api-key-secreta
```

- `MONGODB_URI` — URI de conexión a MongoDB
- `API_KEY` — clave que deben incluir las apps consumidoras en el header `x-api-key`

### Correr en desarrollo

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

### Tests

```bash
npm test
```

Los tests usan `mongodb-memory-server`, no requieren MongoDB real.

## API

### `GET /api/prompts/:slug`

Devuelve el contenido markdown del prompt.

**Header requerido:** `x-api-key: <API_KEY>`

| Respuesta | Descripción |
|-----------|-------------|
| `200 text/plain` | Contenido del prompt |
| `401` | API key ausente o incorrecta |
| `404` | Slug no encontrado |

**Nota:** El slug es el identificador único del prompt y no puede modificarse después de creado. Las apps en producción dependen de él como URL estable.
