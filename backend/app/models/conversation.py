from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime

from app.database.base import Base


class Conversation(Base):
    __tablename__ = "conversations"

    id = Column(Integer, primary_key=True, index=True)

    user_message = Column(Text, nullable=False)

    ai_response = Column(Text, nullable=False)

    created_at = Column(DateTime, default=datetime.utcnow)