from fastapi import APIRouter

router = APIRouter(
    prefix="/voice",
    tags=["Voice"],
)


@router.get("/status")
def status():
    return {
        "status": "Voice module ready"
    }