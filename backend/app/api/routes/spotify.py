import httpx
from fastapi import APIRouter, Request, HTTPException

router = APIRouter()

SPOTIFY_API_BASE = "https://api.spotify.com"

@router.get("/top-tracks")
async def get_top_tracks(request: Request, time_range: str = "long_term", limit: int = 5):
    token = request.cookies.get("spotify_access_token")
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
        
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"{SPOTIFY_API_BASE}/v1/me/top/tracks?time_range={time_range}&limit={limit}",
            headers={"Authorization": f"Bearer {token}"}
        )
        
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail="Failed to fetch from Spotify")
        
    return response.json()

@router.get("/top-artists")
async def get_top_artists(request: Request, time_range: str = "long_term", limit: int = 5):
    token = request.cookies.get("spotify_access_token")
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
        
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"{SPOTIFY_API_BASE}/v1/me/top/artists?time_range={time_range}&limit={limit}",
            headers={"Authorization": f"Bearer {token}"}
        )
        
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail="Failed to fetch from Spotify")
        
    return response.json()

@router.post("/playlists")
async def create_playlist(request: Request, body: dict):
    token = request.cookies.get("spotify_access_token")
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
        
    async with httpx.AsyncClient() as client:
        # 1. Create the playlist
        create_res = await client.post(
            f"{SPOTIFY_API_BASE}/v1/me/playlists",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "name": body.get("name"),
                "description": body.get("description", ""),
                "public": body.get("public", False)
            }
        )
        
        if create_res.status_code not in (200, 201):
            raise HTTPException(status_code=create_res.status_code, detail="Failed to create playlist")
            
        playlist = create_res.json()
        
        # 2. Add tracks if provided
        track_uris = body.get("trackUris", [])
        if track_uris:
            add_res = await client.post(
                f"{SPOTIFY_API_BASE}/v1/playlists/{playlist['id']}/items",
                headers={"Authorization": f"Bearer {token}"},
                json={"uris": track_uris}
            )
            if add_res.status_code not in (200, 201):
                # We created the playlist but failed to add tracks
                return playlist
                
        return playlist
