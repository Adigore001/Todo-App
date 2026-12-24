from fastapi import APIRouter,Depends,HTTPException,Request
from sqlalchemy.orm import Session
from schemas.User_schema import UserCreate,userLogin
from database.connection import get_db
from models.User import User

authRouter  = APIRouter()
@authRouter.get("/xyz")
def xyz():
    return "Xyz"

@authRouter.post("/register")
def register(data:UserCreate ,db:Session = Depends(get_db)):
    new_user = User(
        name=data.name,
        email=data.email,
        password = data.password

    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"message": "User registered"}

@authRouter.post('/login')
def login(data:userLogin,request : Request,db:Session = Depends(get_db)):
    exist_user = db.query(User).filter(User.email == data.email).first()
    
    if not exist_user:
         raise HTTPException(
            status_code=404,
            detail="User not found"
        )
    if data.password != exist_user.password:
        raise HTTPException(
        status_code=401,
        detail="Invalid password"
        )
    
    request.session["user_id"] = exist_user.id
    print(request.session)

    return {
        "message": "Login successful",
        "user": {
            "id": exist_user.id,
            "name": exist_user.name,
            "email": exist_user.email
        }
    }

@authRouter.get('/is_login')
def check_login(request:Request):
    # print(request.session)
    user_id = request.session.get('user_id')
    if not user_id:
        return {
            "logged_in": False,
            "message": "User not logged in"
        }
    return {
        "logged_in": True,
        "message": "User logged in",
        "user": {
           
           "id": user_id
        }
    }

@authRouter.post('/api/logout')
def logout(request:Request):
    user = request.session.get("user_id")
    if not user:
        raise HTTPException (status_code=401,detail="Please Login first")

    request.session.clear()

    return {
        "message": "Logged out successfully"
    }