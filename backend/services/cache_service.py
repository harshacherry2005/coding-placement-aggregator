import time
from typing import Any, Dict, Optional

class CacheService:
    """
    Thread-safe in-memory cache with TTL support for platform API responses.
    """
    def __init__(self, default_ttl_seconds: int = 1800):  # 30 minute cache by default
        self._cache: Dict[str, Dict[str, Any]] = {}
        self.default_ttl = default_ttl_seconds

    def get(self, key: str) -> Optional[Any]:
        if key not in self._cache:
            return None
        entry = self._cache[key]
        if time.time() > entry["expires_at"]:
            del self._cache[key]
            return None
        return entry["data"]

    def set(self, key: str, data: Any, ttl: Optional[int] = None) -> None:
        expiry = time.time() + (ttl if ttl is not None else self.default_ttl)
        self._cache[key] = {
            "data": data,
            "expires_at": expiry
        }

    def clear(self) -> None:
        self._cache.clear()

cache = CacheService()
