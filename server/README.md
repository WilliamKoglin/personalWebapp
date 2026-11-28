# Nevermore FastAPI Server

FastAPI backend for the personal web app. The `/will/generate` endpoint uses the Gemini API; the API key stays on the server.

## Configure Gemini

1. Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Set `GEMINI_API_KEY` in the environment used to run the backend. For local development, you can put it in the repository's root `.env` file (that file is gitignored). Never put the key in the React app or commit it.
3. Optionally set `GEMINI_MODEL` to a Gemini model available to your API key. If unset, the backend uses `gemini-3.8-flash`.

For the deployed backend, add `GEMINI_API_KEY` (and optionally `GEMINI_MODEL`) in the hosting provider's environment/secrets settings, then redeploy. Set `FRONTEND_ORIGINS` to the frontend's full origin, such as `https://your-demo.example`, so browser requests are allowed. For a deployed React build, set `REACT_APP_API_BASE_URL` to the backend's base URL (for example `https://your-api.example`) in the frontend build environment and rebuild it. Leave `REACT_APP_API_BASE_URL` unset for local development.

## Run locally

From the `server` directory:

```bash
python -m venv venv
source venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
python main.py
```

The API runs at `http://localhost:8000`. Interactive API documentation is at `http://localhost:8000/docs`.

## Endpoints

- `GET /` - Welcome message
- `GET /will/` - Backend welcome message
- `POST /will/generate` - Accepts a `messages` array with `user` and `assistant` messages and returns the updated conversation in `response`.
