import os

from dotenv import load_dotenv
from fastapi import APIRouter
from google import genai

load_dotenv()

router = APIRouter(
    prefix="/ai",
    tags=["AI"],
)

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


@router.get("/hello")
def hello():

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents="Say hello in one short sentence."
    )

    return {
        "response": response.text
    }