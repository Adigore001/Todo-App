from fastapi import APIRouter,Depends,HTTPException,Request
from sqlalchemy.orm import Session
from schemas.User_schema import UserCreate,userLogin
from database.connection import get_db
from models.User import User
from models.Task import Tasks
from schemas.task_schema import TaskSchema


user_route = APIRouter()



@user_route.post("/api/add-task")
def add_task(data:dict,request:Request,db:Session = Depends(get_db)):
    user_id = request.session.get('user_id')

    if not user_id:
        raise HTTPException(status_code=401, detail=" You Are Not logged in")
    
    new_task = Tasks(
        title = data['title'],
        description = data['description'],
        user_id = user_id
    )  
    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    return {
        "message": "Task added successfully",
        "task_id": new_task.id
    }

@user_route.get("/api/get-data")
def get_data(request:Request,db:Session = Depends(get_db)):
    user_id= request.session.get('user_id')
    if not user_id:
        raise HTTPException(status_code=401, detail="Not logged in")

    user_data = db.query(User).filter(User.id==user_id).first()
    task_data  =db.query(Tasks).filter(Tasks.user_id == user_id).order_by(Tasks.id.desc()).all()
    return{
        'userData':user_data,       #purn data nhi send karyacha need update
        'taskData':task_data
    }


@user_route.get("/api/get-task/{task_id}")
def get_data(task_id:int,request:Request,db:Session = Depends(get_db)):
    user_id= request.session.get('user_id')
    if not user_id:
        raise HTTPException(status_code=401, detail="Not logged in")
    # print(task_id)
    task = db.query(Tasks).filter(Tasks.id == task_id).first()

    return {
        'task':task
    }


@user_route.put("/api/update-task/{task_id}")
def get_data(task_id:int,data:TaskSchema,request:Request,db:Session = Depends(get_db)):
    user_id= request.session.get('user_id')
    if not user_id:
        raise HTTPException(status_code=401, detail="Not logged in")
    
    task = db.query(Tasks).filter(Tasks.id == task_id,Tasks.user_id == user_id).first()
    print(task)

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    task.title = data.title
    task.description = data.description

    db.commit()

    return {
        'task':task
    }

@user_route.delete('/api/delete-task/{id}')
def deletetask(id:int,request:Request,db:Session = Depends(get_db)):
    task = db.query(Tasks).filter(Tasks.id == id).first()
    if not task:
        raise HTTPException(status_code=404,detail='Task Not Found')

    db.delete(task)
    db.commit()
    

    return {"message": "Task deleted successfully"}


