from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "Voice Agents Platform"
    GEMINI_API_KEY: str
    DATABASE_URL: str
    REDIS_URL: str
    DEEPGRAM_API_KEY: str = ""
    ELEVENLABS_API_KEY: str = ""

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore",
    )


settings = Settings()