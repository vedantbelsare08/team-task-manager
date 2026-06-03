from fastapi import APIRouter, Depends
from pydantic import BaseModel
from app.database.db import db
from app.middleware.auth_middleware import verify_token

router = APIRouter()

projects_collection = db["projects"]


class ProjectModel(BaseModel):
    name: str
    description: str


@router.post("/")
def create_project(
    project: ProjectModel,
    user=Depends(verify_token)
):

    new_project = {
        "name": project.name,
        "description": project.description,
        "created_by": user["email"]
    }

    projects_collection.insert_one(new_project)

    return {
        "message": "Project created successfully"
    }


@router.get("/")
def get_projects(user=Depends(verify_token)):

    projects = list(projects_collection.find(
        {},
        {
            "_id": 0
        }
    ))

    return projects