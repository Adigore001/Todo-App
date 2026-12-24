from sqlalchemy import String,Integer,ForeignKey,Column
from database.connection import Base

class Tasks(Base):
    __tablename__ = "Tasks"
    id = Column(Integer,primary_key=True)
    title = Column(String,nullable=False)
    description = Column(String)

    user_id = Column(
        Integer,ForeignKey('users.id')
    )