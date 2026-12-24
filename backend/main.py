from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.sessions import SessionMiddleware
from database.connection import engine,Base
import os
from models.User import User
from models.Task import Tasks
from routes.auth import authRouter
from routes.user import user_route
from config import settings


app = FastAPI()

app.add_middleware(
    SessionMiddleware,
    secret_key=settings.SECRET_KEY,  # Use an environment variable in production [0.7.4]
    session_cookie="session",
    max_age=3600 * 24,  # 1 day in seconds [0.7.4]
    same_site="lax",    # Use "none" + https_only=True if frontend/backend are on different domains in production
    https_only=bool(os.getenv("RENDER"))   # Set to True in production (requires HTTPS) [0.7.4]
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

Base.metadata.create_all(bind=engine)
app.include_router(authRouter)
app.include_router(user_route)

