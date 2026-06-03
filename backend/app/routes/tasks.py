from fastapi import APIRouter, Depends
from pydantic import BaseModel
from app.database.db import db
from app.middleware.auth_middleware import verify_token

router = APIRouter()

tasks_collection = db["tasks"]


class TaskModel(BaseModel):
    title: str
    description: str
    assigned_to: str
    status: str
    project_name: str


@router.post("/")
def create_task(
    task: TaskModel,
    user=Depends(verify_token)
):

    new_task = {
        "title": task.title,
        "description": task.description,
        "assigned_to": task.assigned_to,
        "status": task.status,
        "project_name": task.project_name,
        "created_by": user["email"]
    }

    tasks_collection.insert_one(new_task)

    return {
        "message": "Task created successfully"
    }


@router.get("/")
def get_tasks(user=Depends(verify_token)):

    tasks = list(tasks_collection.find(
        {},
        {
            "_id": 0
        }
    ))

    return tasks