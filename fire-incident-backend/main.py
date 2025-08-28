from fastapi import FastAPI, UploadFile, Form, Depends
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
import shutil, os
from database import SessionLocal, Incident
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
# Allow frontend (React) to talk to backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

os.makedirs("uploads", exist_ok=True)
# serve uploaded images
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.post("/api/incidents")
def create_incident(
    title: str = Form(...),
    incident_type: str = Form(...),
    description: str = Form(None),
    location: str = Form(None),
    image: UploadFile = None,
    db: Session = Depends(get_db),
):
    file_path = None
    if image:
        os.makedirs("uploads", exist_ok=True)
        file_path = f"uploads/{image.filename}"
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)

    incident = Incident(
        title=title,
        description=description,
        incident_type=incident_type,
        location=location,
        image=file_path,
    )
    db.add(incident)
    db.commit()
    db.refresh(incident)
    return {"message": "Incident created", "incident": incident.id}


@app.get("/api/incidents")
def list_incidents(db: Session = Depends(get_db)):
    incidents = db.query(Incident).order_by(Incident.created_at.desc()).all()
    return incidents
