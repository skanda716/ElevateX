from typing import Dict, Any, Optional
from fastapi import APIRouter, Depends, Form
from pydantic import BaseModel
from app.services.security import (
    create_access_token,
    get_current_user,
    require_roles,
    encrypt_pii,
    decrypt_pii,
    ROLE_SCOPES
)

router = APIRouter(prefix="/auth", tags=["security-oauth2-rbac"])

class TokenRequest(BaseModel):
    email: str
    role: str = "management"
    name: Optional[str] = None
    password: Optional[str] = "demo"

class EncryptRequest(BaseModel):
    plaintext: str

@router.post("/token")
def login_oauth2(payload: TokenRequest):
    """Issue an OAuth 2.0 HS256 JWT Bearer token with Role-Based Access Control scopes."""
    role = payload.role if payload.role in ROLE_SCOPES else "rep"
    scopes = ROLE_SCOPES[role]
    token = create_access_token({
        "sub": payload.email or f"{role}@pharmalead.ai",
        "name": payload.name or role.title(),
        "role": role,
        "scopes": scopes
    })
    return {
        "access_token": token,
        "token_type": "bearer",
        "role": role,
        "scopes": scopes,
        "expires_in": 28800
    }

@router.post("/oauth2/form")
def login_oauth2_form(
    username: str = Form(...),
    password: str = Form(...),
    scope: str = Form("management")
):
    """Standard OAuth2PasswordRequestForm compatible endpoint for Swagger UI Authorize."""
    role = scope if scope in ROLE_SCOPES else "management"
    token = create_access_token({
        "sub": username,
        "role": role,
        "scopes": ROLE_SCOPES[role]
    })
    return {"access_token": token, "token_type": "bearer"}

@router.get("/me")
def read_me(user: Dict[str, Any] = Depends(require_roles(["management", "rep", "customer"]))):
    """Protected RBAC endpoint returning verified OAuth 2.0 token claims."""
    return {"authenticated": True, "claims": user}

@router.post("/encrypt-demo")
def test_fernet_encryption(payload: EncryptRequest):
    """Demonstrate AES-128 Fernet symmetric encryption for HCP PII data protection."""
    token = encrypt_pii(payload.plaintext)
    decrypted = decrypt_pii(token)
    return {
        "algorithm": "AES-128-CBC + HMAC-SHA256 (Fernet)",
        "plaintext": payload.plaintext,
        "ciphertext": token,
        "verified_decrypt": decrypted
    }
