from pydantic import BaseModel
from typing import Optional

class TeamMemberBase(BaseModel):
    name: str
    role: str
    department: str = "Engineering"
    bio: str
    photo_url: str | None = None
    linkedin: str | None = None

class TeamMemberCreate(TeamMemberBase):
    pass

class TeamMember(TeamMemberBase):
    id: int

    class Config:
        from_attributes = True