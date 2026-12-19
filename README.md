# Personal Web App

A small React and FastAPI web application built as a personal project. It preserves the original project homepage and focuses on a Gemini-powered chat demo.

## What the app includes

- **Home (`/`)** — an introduction to the project and its origin.
- **Chat with William (`/will`)** — a chat interface. The backend sends the conversation, a custom persona prompt, and resume context to Gemini. The token limit for the conversation is 1200 tokens for a conversation sent to the Gemini API.

> **Project update:** As of 11/27/2027, the recipe and joke features have been trimmed from the app because the SampleAPIs sources were discontinued. The homepage remains to preserve the project's origin, and the chat is the active feature.

## Project layout

```text
app/                         React frontend
  src/pages/                 Home and chat pages
server/                      FastAPI backend
  app/api/                   HTTP endpoints
  app/prompts/               Chat persona and resume context
  app/services/gemini_service.py
documents/will_documents/    Resume context used by the chat prompt
render.yaml                  Render frontend and backend service definitions
```

## Run locally

You need Node.js with npm and Python installed.

### 1. Configure the Gemini key

Create an API key in [Google AI Studio](https://aistudio.google.com/app/apikey). Put it in the repository-root `.env` file:

```dotenv
GEMINI_API_KEY=your-key-here
# Optional: defaults to gemini-3.8-flash
GEMINI_MODEL=gemini-3.8-flash
```

The `.env` file is gitignored. Keep the key on the backend; never add it to React code or commit it.

### 2. Start the backend

From the repository root:

```bash
cd server
python -m venv .venv
source .venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
python main.py
```

The backend listens on `http://localhost:8000`. API documentation is available at `http://localhost:8000/docs`.

### 3. Start the frontend

In another terminal:

```bash
cd app
npm install
npm start
```

Open `http://localhost:3000`. The chat uses `http://localhost:8000` by default.

## Chat API

The frontend sends chat requests to `POST /will/generate`. The request contains the conversation so far:

```json
{
  "messages": [
    { "role": "user", "content": "Hi" }
  ]
}
```

The response contains the conversation history with the new assistant reply:

```json
{
  "response": [
    { "role": "user", "content": "Hi" },
    { "role": "assistant", "content": "..." }
  ]
}
```

The backend also exposes the router under `/api`, so `POST /api/generate` is available. Chat instructions and resume context are defined in `server/app/prompts/prompts.py`; Gemini provider settings are in `server/app/services/gemini_service.py`.

## Deployment configuration

`render.yaml` describes a Render web service for the backend and a static site for the frontend. Configure these values in the Render service settings:

| Service | Variable | Value |
| --- | --- | --- |
| Backend | `GEMINI_API_KEY` | Your Gemini API key |
| Backend | `GEMINI_MODEL` | Optional model name; defaults to `gemini-3.8-flash` |
| Backend | `FRONTEND_ORIGINS` | Frontend origin, such as `https://your-site.onrender.com` |
| Frontend | `REACT_APP_API_BASE_URL` | Backend base URL, such as `https://your-api.onrender.com` |

`REACT_APP_API_BASE_URL` is read when the React app is built, so rebuild/redeploy the frontend after changing it. `FRONTEND_ORIGINS` can contain comma-separated origins. For local development, the defaults allow `http://localhost:3000` to call `http://localhost:8000`.

## Notes

- The chat requires a working `GEMINI_API_KEY`; without it, chat requests return an error.
- The backend's prompt loads resume context from `documents/will_documents/will_resume.md`.
- The app has no user accounts, database, or saved chat sessions. Chat history lives in the browser's current page state.
