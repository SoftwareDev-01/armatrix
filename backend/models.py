from sqlalchemy import Column, Integer, String, Text
from database import Base

class TeamMember(Base):
    __tablename__ = "team_members_v2"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    role = Column(String)
    department = Column(String, default="Engineering")
    bio = Column(String)
    photo_url = Column(String)
    linkedin = Column(String)