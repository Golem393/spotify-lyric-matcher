from typing import Optional
from pydantic import BaseModel
from datetime import datetime

class TournamentResultInsert(BaseModel):
    mode: str
    winner_id: str
    winner_label: str
    winner_img: Optional[str] = None
    bracket_size: int

class TournamentResultRow(BaseModel):
    id: str
    user_id: str
    mode: str
    winner_id: str
    winner_label: str
    winner_img: Optional[str] = None
    bracket_size: int
    created_at: datetime
