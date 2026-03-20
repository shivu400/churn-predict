import os
import joblib
import pandas as pd
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from typing import Optional
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware

# Define schema for input validation
class CustomerData(BaseModel):
    age: int = Field(..., gt=0, description="Age of the customer")
    monthly_spend: float = Field(..., gt=0, description="Monthly spend in currency")
    tenure: Optional[float] = Field(None, ge=0, description="Tenure in months (can be missing)")
    plan_type: str = Field(..., description="Subscription plan type (e.g., basic, premium)")
    support_calls: Optional[float] = Field(None, ge=0, description="Number of support calls")
    last_login_days: Optional[float] = Field(None, ge=0, description="Days since last login")

# Define schema for response
class PredictionResponse(BaseModel):
    churn: str

app = FastAPI(
    title="Customer Churn Prediction API",
    description="API to predict if a customer will churn based on their details.",
    version="1.0.0"
)

# Add CORS Middleware so React app running on a different port can communicate with the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to your domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the model on startup
MODEL_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "models", "churn_model.pkl")
model_pipeline = None

@app.on_event("startup")
def load_model():
    """Loads the ML pipeline on application startup."""
    global model_pipeline
    if os.path.exists(MODEL_PATH):
        model_pipeline = joblib.load(MODEL_PATH)
        print(f"Model loaded successfully from {MODEL_PATH}")
    else:
        print(f"Warning: Model not found at {MODEL_PATH}. Make sure to run src/train.py first.")

@app.post("/predict", response_model=PredictionResponse)
def predict_churn(customer: CustomerData):
    """
    Takes customer data and returns churn prediction.
    """
    if model_pipeline is None:
        raise HTTPException(
            status_code=503, 
            detail="Model is not loaded. Please train the model and restart the server."
        )
        
    try:
        # Convert the incoming JSON payload to a pandas DataFrame
        # The pipeline expects a DataFrame to apply the ColumnTransformer properly
        input_data = pd.DataFrame([customer.model_dump()])
        
        # Make prediction
        prediction = model_pipeline.predict(input_data)
        
        # Map binary prediction back to target strings
        churn_status = "yes" if prediction[0] == 1 else "no"
        
        return {"churn": churn_status}
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Prediction error: {str(e)}")

# Setup Static files to serve frontend
STATIC_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "static")
if not os.path.exists(STATIC_DIR):
    os.makedirs(STATIC_DIR)

app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")

@app.get("/")
def serve_index():
    """Serves the frontend application."""
    index_path = os.path.join(STATIC_DIR, "index.html")
    if os.path.exists(index_path):
        return FileResponse(index_path)
    return {"status": "ok", "message": "API is running, but frontend index.html not found."}
