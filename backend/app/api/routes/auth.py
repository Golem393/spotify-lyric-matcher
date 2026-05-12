import uuid
import httpx
import base64
from fastapi import APIRouter, Request, HTTPException, status
from fastapi.responses import RedirectResponse
import urllib.parse
from app.config import settings

router = APIRouter()

SCOPES = [
    "user-read-private",
    "user-read-email",
    "user-top-read",
    "playlist-modify-public",
    "playlist-modify-private",
]

@router.get("/login")
async def login():
    if not settings.SPOTIFY_CLIENT_ID or not settings.SPOTIFY_REDIRECT_URI:
        raise HTTPException(status_code=500, detail="Missing Spotify configuration")

    state = uuid.uuid4().hex[:16]
    encoded_scopes = urllib.parse.quote(" ".join(SCOPES))

    redirect_url = (
        f"https://accounts.spotify.com/authorize"
        f"?response_type=code"
        f"&client_id={settings.SPOTIFY_CLIENT_ID}"
        f"&scope={encoded_scopes}"
        f"&redirect_uri={urllib.parse.quote(settings.SPOTIFY_REDIRECT_URI)}"
        f"&state={state}"
    )

    response = RedirectResponse(url=redirect_url, status_code=status.HTTP_302_FOUND)
    response.set_cookie(
        key="spotify_auth_state",
        value=state,
        httponly=True,
        max_age=3600,
        samesite="lax",
    )
    return response

@router.get("/callback")
async def callback(request: Request, code: str = None, error: str = None):
    if error:
        raise HTTPException(status_code=400, detail=f"Spotify login failed: {error}")
    
    if not code:
        raise HTTPException(status_code=400, detail="No code provided")

    if not settings.SPOTIFY_CLIENT_ID or not settings.SPOTIFY_CLIENT_SECRET or not settings.SPOTIFY_REDIRECT_URI:
        raise HTTPException(status_code=500, detail="Missing Spotify configuration")

    auth_str = f"{settings.SPOTIFY_CLIENT_ID}:{settings.SPOTIFY_CLIENT_SECRET}"
    b64_auth_str = base64.b64encode(auth_str.encode()).decode()

    async with httpx.AsyncClient() as client:
        token_response = await client.post(
            "https://accounts.spotify.com/api/token",
            headers={
                "Content-Type": "application/x-www-form-urlencoded",
                "Authorization": f"Basic {b64_auth_str}",
            },
            data={
                "code": code,
                "redirect_uri": settings.SPOTIFY_REDIRECT_URI,
                "grant_type": "authorization_code",
            },
        )

    if token_response.status_code != 200:
        raise HTTPException(status_code=400, detail=f"Failed to get token: {token_response.text}")

    data = token_response.json()
    
    response = RedirectResponse(url=settings.FRONTEND_URL, status_code=status.HTTP_302_FOUND)
    response.set_cookie(
        key="spotify_access_token",
        value=data["access_token"],
        max_age=data["expires_in"],
        httponly=True,
        samesite="lax",
        path="/",
    )
    response.set_cookie(
        key="spotify_logged_in",
        value="true",
        max_age=data["expires_in"],
        httponly=False,
        samesite="lax",
        path="/",
    )
    return response
