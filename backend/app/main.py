from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.auth import router as auth_router
from app.routes.projects import router as project_router
from app.routes.tasks import router as task_router

openapi_tags = [
    {"name": "auth", "description": "Authentication and user endpoints."},
    {"name": "projects", "description": "Project management endpoints."},
    {"name": "tasks", "description": "Task management endpoints."},
]

app = FastAPI(
    title="Team Task Manager API",
    description="FastAPI backend for team task and project management.",
    version="1.0.0",
    openapi_tags=openapi_tags,
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, tags=["auth"])
app.include_router(project_router, tags=["projects"])
app.include_router(task_router, tags=["tasks"])

@app.get("/")
def home():
    return {"message": "FastAPI + MongoDB Connected"}
