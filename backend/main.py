from fastapi import FastAPI, UploadFile, File, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import database
import ml_model
from pydantic import BaseModel
from typing import List

app = FastAPI(title="AI Plant Doctor API")

# Configure CORS for Vite frontend (typically localhost:5173 or localhost:3000)
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all for development. Change in prod.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ml_model.load_model()

@app.post("/predict")
async def predict(file: UploadFile = File(...), db: Session = Depends(database.get_db)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image.")
    
    image_bytes = await file.read()
    image = ml_model.process_image(image_bytes)
    prediction = ml_model.predict_disease(image)
    
    # Save to history
    db_record = database.PredictionHistory(
        filename=file.filename,
        disease_name=prediction["disease"],
        confidence=prediction["confidence"],
        treatment=prediction["treatment"]
    )
    db.add(db_record)
    db.commit()
    db.refresh(db_record)

    return {
        "id": db_record.id,
        "filename": db_record.filename,
        "disease": prediction["disease"],
        "confidence": prediction["confidence"],
        "treatment": prediction["treatment"],
        "basic_care": prediction["basic_care"],
        "timestamp": db_record.timestamp
    }

@app.get("/history")
def get_history(db: Session = Depends(database.get_db)):
    records = db.query(database.PredictionHistory).order_by(database.PredictionHistory.timestamp.desc()).all()
    return records

@app.delete("/history")
def clear_history(db: Session = Depends(database.get_db)):
    db.query(database.PredictionHistory).delete()
    db.commit()
    return {"message": "History cleared"}
