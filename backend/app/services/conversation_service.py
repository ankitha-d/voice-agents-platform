from sqlalchemy.orm import Session

from app.models.conversation import Conversation


class ConversationService:

    @staticmethod
    def create(db: Session, title: str):

        conversation = Conversation(
            title=title
        )

        db.add(conversation)
        db.commit()
        db.refresh(conversation)

        return conversation

    @staticmethod
    def get_all(db: Session):

        return db.query(Conversation).all()

    @staticmethod
    def get(db: Session, conversation_id: str):

        return db.query(Conversation).filter(
            Conversation.id == conversation_id
        ).first()