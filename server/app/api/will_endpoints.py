import logging

from fastapi import APIRouter, HTTPException
from app.models.request_models import PromptRequest, PromptResponse
from app.services.gemini_service import get_gemini_response
from app.prompts.prompts import WILL_PROMPT, WILL_RESUME

router = APIRouter()
logger = logging.getLogger(__name__)

@router.post("/generate", response_model=PromptResponse)
def generate_response(
    request: PromptRequest,
    system_prompt=WILL_PROMPT,
    system_resume=WILL_RESUME
    ):

    try:
        updated_conversation = get_gemini_response(
        system_prompt,
        system_resume,
        request.messages,
        )
        return PromptResponse(response=updated_conversation)
    except Exception:
        logger.exception("Gemini chat request failed")
        raise HTTPException(status_code=502, detail="AI provider request failed")

@router.get("/")
def read_root():
    return {"message": "Welcome to the Nevermore API"}
