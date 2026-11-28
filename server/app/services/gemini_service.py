import os
from typing import List

from dotenv import load_dotenv
from google import genai
from google.genai import types

from app.utilities.datetime_util import get_current_datetime
from app.utilities.token_trimming_util import trim_conversation_history


MAX_INPUT_TOKENS = 1200
MAX_OUTPUT_TOKENS = 500
DEFAULT_MODEL = "gemini-3.5-flash-lite"

load_dotenv()


def get_gemini_response(
    system_prompt: str,
    system_resume: str,
    conversation_history: List,
) -> List[dict]:
    """Generate one assistant turn and return the trimmed conversation history."""
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY is not configured")

    model = os.getenv("GEMINI_MODEL", DEFAULT_MODEL)
    client = genai.Client(api_key=api_key)

    # System instructions belong in the provider config. Ignore client-supplied
    # system messages so a caller cannot replace the app's instructions.
    history = [message for message in conversation_history if message.role in {"user", "assistant"}]
    trimmed_history = trim_conversation_history(history, MAX_INPUT_TOKENS)
    while trimmed_history and trimmed_history[0].role == "assistant":
        trimmed_history.pop(0)
    if not trimmed_history or trimmed_history[-1].role != "user":
        raise ValueError("Conversation must end with a user message")

    # Gemini represents assistant turns as "model" and requires chat history to
    # start with a user message and alternate between user and model.
    gemini_history = [
        types.Content(
            role="user" if message.role == "user" else "model",
            parts=[types.Part.from_text(text=message.content)],
        )
        for message in trimmed_history[:-1]
    ]

    system_instruction = (
        f"{system_prompt}\n\n{system_resume}\n\n{get_current_datetime()}"
    )
    chat = client.chats.create(
        model=model,
        history=gemini_history,
        config=types.GenerateContentConfig(
            system_instruction=system_instruction,
            temperature=0.7,
            max_output_tokens=MAX_OUTPUT_TOKENS,
        ),
    )
    response = chat.send_message(trimmed_history[-1].content)
    ai_reply = (response.text or "").strip()
    if not ai_reply:
        raise RuntimeError("Gemini returned an empty response")

    return trimmed_history + [{"role": "assistant", "content": ai_reply}]
