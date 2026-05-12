from typing import List, Dict, Any
from app.database import supabase
from app.schemas.tournament import TournamentResultInsert, TournamentResultRow

TABLE = "tournament_results"

async def save_tournament_result(user_id: str, data: TournamentResultInsert) -> TournamentResultRow:
    if not supabase:
        raise RuntimeError("Supabase is not configured")

    insert_data = data.model_dump()
    insert_data["user_id"] = user_id

    response = supabase.table(TABLE).insert(insert_data).execute()
    if not response.data:
        raise Exception("Failed to insert tournament result")
    
    return TournamentResultRow(**response.data[0])

async def get_tournament_history(user_id: str, limit: int = 20) -> List[TournamentResultRow]:
    if not supabase:
        raise RuntimeError("Supabase is not configured")

    response = supabase.table(TABLE).select("*").eq("user_id", user_id).order("created_at", desc=True).limit(limit).execute()
    
    return [TournamentResultRow(**row) for row in response.data]
