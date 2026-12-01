import os
import datetime
import hashlib
from typing import Optional, List, Dict, Any
import jwt
from cryptography.fernet import Fernet
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer

SECRET_KEY = os.getenv("JWT_SECRET_KEY", "pharmalead-ai-enterprise-oauth2-secret-2026")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 480

# Fernet AES-128-CBC + HMAC encryption key (persisted per session or env)
_ENV_FERNET_KEY = os.getenv("FERNET_KEY")
if _ENV_FERNET_KEY:
    FERNET_KEY = _ENV_FERNET_KEY.encode()
else:
    # Deterministic fallback key derived for prototype continuity across restarts
    digest = hashlib.sha256(SECRET_KEY.encode()).digest()
    import base64
    FERNET_KEY = base64.urlsafe_b64encode(digest)

cipher_suite = Fernet(FERNET_KEY)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/token", auto_error=False)

ROLE_SCOPES: Dict[str, List[str]] = {
    "management": ["leads:read", "leads:write", "assign:execute", "analytics:read", "audit:read", "crm:sync", "n8n:trigger"],
    "rep": ["leads:read", "leads:write", "route:manage", "copilot:use", "mobile:sync"],
    "customer": ["inquiries:read", "inquiries:write", "consent:manage", "dossiers:read"]
}

def encrypt_pii(plaintext: str) -> str:
    """Encrypt sensitive HCP PII using AES-128 Fernet symmetric encryption."""
    if not plaintext:
        return ""
    return cipher_suite.encrypt(plaintext.encode("utf-8")).decode("utf-8")

def decrypt_pii(ciphertext: str) -> str:
    """Decrypt encrypted HCP PII token."""
    if not ciphertext:
        return ""
    try:
        return cipher_suite.decrypt(ciphertext.encode("utf-8")).decode("utf-8")
    except Exception:
        return "[Encrypted Payload]"

def create_access_token(data: Dict[str, Any], expires_delta: Optional[datetime.timedelta] = None) -> str:
    to_encode = data.copy()
    expire = datetime.datetime.utcnow() + (expires_delta or datetime.timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire, "iat": datetime.datetime.utcnow(), "iss": "pharmalead-oauth2"})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def decode_token(token: str) -> Dict[str, Any]:
    try:
        return jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="OAuth 2.0 token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid OAuth 2.0 Bearer token")

def get_current_user(token: Optional[str] = Depends(oauth2_scheme)) -> Optional[Dict[str, Any]]:
    if not token:
        return None
    return decode_token(token)

def require_roles(allowed_roles: List[str]):
    """RBAC Enforcement Dependency."""
    def role_checker(user: Optional[Dict[str, Any]] = Depends(get_current_user)):
        if user is None:
            # Allow demo prototype access when unauthenticated header, or enforce when token is provided
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="OAuth 2.0 Bearer token required for RBAC protected resource",
                headers={"WWW-Authenticate": "Bearer"},
            )
        if user.get("role") not in allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"RBAC Denied: Role '{user.get('role')}' lacks permission. Required: {allowed_roles}"
            )
        return user
    return role_checker
