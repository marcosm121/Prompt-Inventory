# Prompt Inventory

Prompt server for production applications. Centralizes and lets you edit markdown prompts without redeploying.

**Live demo:** [https://prompt-inventory.onrender.com](https://prompt-inventory.onrender.com/)

![Prompt Inventory - Admin UI](docs/screenshot.png)

![Prompt Inventory - Prompt Editor](docs/editor-screenshot.png)

## The Problem It Solves

When a production app has hardcoded prompts, any change requires modifying code and redeploying. Prompt Inventory decouples prompts from the app: the server serves them over HTTP and the app consumes them at runtime. Updating a prompt is as simple as editing it in the UI.

## How It Works

- **Admin UI** (`/`) — interface to create, edit, and delete prompts
- **Public API** (`GET /api/prompts/:slug`) — endpoint returning the prompt content as plain text (markdown), protected by an API key

Production apps consume the endpoint like this:

```ts
const res = await fetch(`${process.env.PROMPT_SERVER_URL}/api/prompts/my-prompt`, {
  headers: { 'x-api-key': process.env.PROMPT_API_KEY },
})
const prompt = await res.text()
```

## Setup

### Requirements

- Node.js 18+
- MongoDB (local or cloud)

### Installation

```bash
git clone https://github.com/marcosm121/Prompt-Inventory.git
cd Prompt-Inventory
npm install
```

### Environment Variables

Create `.env.local` in the project root:

```
MONGODB_URI=mongodb://localhost:27017/prompt-inventory
API_KEY=your-secret-api-key
```

- `MONGODB_URI` — MongoDB connection URI
- `API_KEY` — key that consuming apps must include in the `x-api-key` header

### Run in Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Tests

```bash
npm test
```

Tests use `mongodb-memory-server` and do not require a live MongoDB instance.

## API

### `GET /api/prompts/:slug`

Returns the markdown content of the prompt.

**Required header:** `x-api-key: <API_KEY>`

| Response | Description |
|----------|-------------|
| `200 text/plain` | Prompt content |
| `401` | Missing or invalid API key |
| `404` | Slug not found |

**Note:** The slug is the unique identifier of the prompt and cannot be modified after creation. Production apps rely on it as a stable URL.
