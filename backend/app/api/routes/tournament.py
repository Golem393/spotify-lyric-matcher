import httpx
from typing import List
from fastapi import APIRouter, Request, HTTPException, Depends
from app.schemas.tournament import TournamentResultInsert, TournamentResultRow
from app.services.tournament import save_tournament_result, get_tournament_history

router = APIRouter()

async def get_current_user_id(request: Request) -> str:
    token = request.cookies.get("spotify_access_token")
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")

    async with httpx.AsyncClient() as client:
        res = await client.get(
            "https://api.spotify.com/v1/me",
            headers={"Authorization": f"Bearer {token}"}
        )
        if res.status_code != 200:
            raise HTTPException(status_code=401, detail="Invalid or expired Spotify token")
        
        data = res.json()
        return data.get("id")

@router.post("/results", response_model=TournamentResultRow, status_code=201)
async def create_result(
    result_in: TournamentResultInsert,
    user_id: str = Depends(get_current_user_id)
):
    try:
        return await save_tournament_result(user_id, result_in)
    except Exception as e:
        print(f"[tournament] save failed: {e}")
        raise HTTPException(status_code=500, detail="Failed to save result")

@router.get("/results", response_model=List[TournamentResultRow])
async def get_results(
    limit: int = 20,
    user_id: str = Depends(get_current_user_id)
):
    try:
        return await get_tournament_history(user_id, limit)
    except Exception as e:
        print(f"[tournament] fetch failed: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch results")
