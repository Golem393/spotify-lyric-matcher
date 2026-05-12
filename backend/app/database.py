from typing import Any
from supabase.client import create_client, Client

from .config import settings

def get_supabase_client() -> Client | None:
    if not settings.SUPABASE_URL or not settings.SUPABASE_ANON_KEY:
        print("[supabase] Missing SUPABASE_URL or SUPABASE_ANON_KEY — database features will be unavailable.")
        return None

    return create_client(
        settings.SUPABASE_URL,
        settings.SUPABASE_ANON_KEY,
    )

supabase = get_supabase_client()
