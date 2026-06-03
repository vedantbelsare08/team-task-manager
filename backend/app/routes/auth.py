from fastapi import APIRouter, HTTPException
from app.database.db import db
from pydantic import BaseModel
from passlib.context import CryptContext
import jwt
import os
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

SECRET_KEY = os.getenv("JWT_SECRET")

users_collection = db["users"]


class SignupModel(BaseModel):
    name: str
    email: str
    password: str
    role: str


class LoginModel(BaseModel):
    email: str
    password: str


@router.post("/signup")
def signup(user: SignupModel):

    existing_user = users_collection.find_one({
        "email": user.email
    })

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="User already exists"
        )

    hashed_password = pwd_context.hash(user.password)

    new_user = {
        "name": user.name,
        "email": user.email,
        "password": hashed_password,
        "role": user.role
    }

    users_collection.insert_one(new_user)

    return {
        "message": "User created successfully"
    }


@router.post("/login")
def login(user: LoginModel):

    existing_user = users_collection.find_one({
        "email": user.email
    })

    if not existing_user:
        raise HTTPException(
            status_code=401,
            detail="User not found"
        )

    password_match = pwd_context.verify(
        user.password,
        existing_user["password"]
    )

    if not password_match:
        raise HTTPException(
            status_code=401,
            detail="Invalid password"
        )

    token = jwt.encode(
        {
            "email": existing_user["email"],
            "role": existing_user["role"]
        },
        SECRET_KEY,
        algorithm="HS256"
    )

    return {
        "token": token,
        "role": existing_user["role"]
    }