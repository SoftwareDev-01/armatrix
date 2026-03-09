import redis
import json
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
from database import Base, engine, SessionLocal
import models, schemas

import os

# Initialize Redis client 

REDIS_URL = os.getenv("REDIS_URL")

try:
    redis_client = redis.from_url(REDIS_URL, decode_responses=True)
    redis_client.ping()
    REDIS_ENABLED = True
    print("Connected to Redis")
except (redis.ConnectionError, ValueError):
    print("Redis not available or invalid URL, caching disabled.")
    REDIS_ENABLED = False

CACHE_KEY = "team_members_list"
CACHE_EXPIRE = 3600 

# For creating tables inside database from classes(ORM Models)
Base.metadata.create_all(bind=engine)


def seed_data():
    db = SessionLocal()
    try:
        if db.query(models.TeamMember).count() == 0:
            print("Seeding initial team members...")
            members = [
                models.TeamMember(
                    name="Aarav Sharma", 
                    role="Lead Architect", 
                    department="Engineering", 
                    bio="Visionary behind the core TeamSync protocol.",
                    photo_url="https://ui-avatars.com/api/?name=Aarav+Sharma&background=6366f1&color=fff",
                    linkedin="https://linkedin.com"
                ),
                models.TeamMember(
                    name="Priya", 
                    role="Product Designer", 
                    department="Design", 
                    bio="Crafting intuitive experiences for decentralized systems.",
                    photo_url="https://ui-avatars.com/api/?name=Priya&background=a855f7&color=fff",
                    linkedin="https://linkedin.com"
                )
            ]
            db.add_all(members)
            db.commit()
    finally:
        db.close()

seed_data()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# To get the DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def invalidate_cache():
    if REDIS_ENABLED:
        redis_client.delete(CACHE_KEY)

@app.get("/team", response_model=list[schemas.TeamMember])
def get_team(db: Session = Depends(get_db)):
    
    if REDIS_ENABLED:
        cached_data = redis_client.get(CACHE_KEY)
        if cached_data:
            print("CACHE HIT")
            return json.loads(cached_data)

    print("CACHE MISS")
    members = db.query(models.TeamMember).all()
    
    
    if REDIS_ENABLED:
        # JSON serialization
        members_json = [schemas.TeamMember.model_validate(m).model_dump() for m in members]
        redis_client.setex(CACHE_KEY, CACHE_EXPIRE, json.dumps(members_json))
    
    return members

@app.post("/team", response_model=schemas.TeamMember)
def create_member(member: schemas.TeamMemberCreate, db: Session = Depends(get_db)):
    db_member = models.TeamMember(**member.model_dump())
    db.add(db_member)
    db.commit()
    db.refresh(db_member)
    invalidate_cache()
    return db_member

@app.put("/team/{member_id}", response_model=schemas.TeamMember)
def update_member(member_id: int, member: schemas.TeamMemberCreate, db: Session = Depends(get_db)):
    db_member = db.query(models.TeamMember).filter(models.TeamMember.id == member_id).first()
    if not db_member:
        raise HTTPException(status_code=404, detail="Member not found")
    
    for key, value in member.model_dump().items():
        setattr(db_member, key, value)
    
    db.commit()
    db.refresh(db_member)
    invalidate_cache()
    return db_member

@app.delete("/team/{member_id}")
def delete_member(member_id: int, db: Session = Depends(get_db)):
    member = db.query(models.TeamMember).filter(models.TeamMember.id == member_id).first()
    if not member:
        raise HTTPException(status_code=404, detail="Member not found")
    db.delete(member)
    db.commit()
    invalidate_cache()
    return {"message": "deleted"}