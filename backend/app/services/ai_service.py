from google import genai

from app.config.settings import settings
from app.database.session import SessionLocal
from app.models.conversation import Conversation

client = genai.Client(api_key=settings.GEMINI_API_KEY)


def chat(message: str) -> str:
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=message,
    )

    ai_reply = response.text

    db = SessionLocal()

    try:
        conversation = Conversation(
            user_message=message,
            ai_response=ai_reply,
        )

        db.add(conversation)
        db.commit()

    finally:
        db.close()

    return ai_reply