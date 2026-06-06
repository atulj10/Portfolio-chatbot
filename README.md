# Portfolio Chatbot — Backend API

Production-ready Node.js + Express backend for a portfolio chatbot powered by Google Gemini. Returns structured HTML responses for direct rendering on the frontend.

## Tech Stack

- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **AI Model:** Google Gemini 2.0 Flash (configurable)
- **Validation:** Zod
- **Security:** Helmet, CORS, express-rate-limit, sanitize-html
- **Logging:** Pino

## Project Structure

```
src/
├── app.js                 # Express app setup
├── server.js              # Entry point
├── config/
│   └── index.js           # Environment variable validation
├── controllers/
│   └── chatController.js  # Request handler
├── data/
│   └── portfolio.js       # Portfolio knowledge base
├── middleware/
│   ├── errorHandler.js    # Global error handling
│   ├── rateLimiter.js     # Rate limiting config
│   └── validator.js       # Input validation (Zod)
├── routes/
│   └── chat.js            # API route definitions
├── services/
│   ├── gemini.js          # Gemini AI integration
│   ├── intentClassifier.js# Intent detection
│   └── questionFilter.js  # Question relevance filtering
└── utils/
    ├── htmlSanitizer.js   # HTML sanitization
    └── logger.js          # Pino logger setup
```

## Setup

### 1. Clone and install

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` with your values:

| Variable | Description | Default |
|---|---|---|
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment | `development` |
| `GEMINI_API_KEY` | **Required.** Google Gemini API key | — |
| `GEMINI_MODEL` | Gemini model name | `gemini-2.0-flash` |
| `GEMINI_TEMPERATURE` | Response creativity (0–2) | `0.3` |
| `GEMINI_MAX_TOKENS` | Max output tokens | `1024` |
| `ALLOWED_ORIGINS` | Comma-separated CORS origins | `http://localhost:5173,http://localhost:3000` |

### 3. Customize portfolio data

Edit `src/data/portfolio.js` with your actual personal information.

### 4. Run

```bash
# Development (with file watching)
npm run dev

# Production
npm start
```

## API

### `POST /api/chat`

Ask a question about Atul Anand.

**Request:**

```json
{
  "message": "What are Atul's skills?"
}
```

**Response (success):**

```json
{
  "success": true,
  "intent": "skills",
  "html": "<div class=\"response skills\"><h3>Skills</h3><ul>...</ul></div>"
}
```

**Response (rejected):**

```json
{
  "success": false,
  "intent": "rejected",
  "html": "<div class=\"rejection\"><p>I can only answer questions related to Atul Anand.</p></div>"
}
```

### `GET /health`

Health check endpoint.

## Intent Detection

Responses are classified into one of:

| Intent | Description |
|---|---|
| `about` | General introduction |
| `skills` | Technical skills and technologies |
| `experience` | Work and internship experience |
| `projects` | Portfolio projects |
| `education` | Academic background |
| `achievements` | Awards and certifications |
| `contact` | Contact information |
| `rejected` | Question not about Atul Anand |

## Security

- **Helmet** — HTTP headers security
- **CORS** — Origin whitelist only
- **Rate limiting** — 30 req / 15 min per IP
- **Input validation** — Zod schema enforcement
- **Output sanitization** — sanitize-html strips forbidden tags
- **Env validation** — Required vars checked at startup
- **Request size limit** — 1KB JSON body limit
- **API key protection** — Key never exposed to client

## Deployment (Render)

### Manual

1. Push to a Git repository
2. Create a new **Web Service** on Render
3. Connect your repository
4. Set:
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add environment variables from `.env.example`
6. Deploy

### Using `render.yaml`

Create a `render.yaml` in your repo root:

```yaml
services:
  - type: web
    name: portfolio-chatbot-api
    env: node
    buildCommand: npm install
    startCommand: npm start
    envVars:
      - key: NODE_ENV
        value: production
      - key: GEMINI_API_KEY
        sync: false
      - key: ALLOWED_ORIGINS
        value: https://your-portfolio-domain.com
```

Then deploy via Render Blueprint.

## Customizing the AI Behavior

Edit `src/services/gemini.js` to modify:

- **Model:** Change `config.geminiModel`
- **Temperature:** Change `config.geminiTemperature`
- **System prompt:** Edit the `SYSTEM_PROMPT` string

## Frontend Integration

The frontend should send `POST` requests to `/api/chat` with `Content-Type: application/json` and render the `html` field directly using `innerHTML` (it is pre-sanitized).

Example fetch:

```js
const res = await fetch('https://your-api.onrender.com/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message: userInput }),
});

const data = await res.json();
document.getElementById('chat-output').innerHTML = data.html;
```
