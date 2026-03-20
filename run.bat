@echo off
echo ==================================================
echo Setting up the Customer Churn Prediction Project...
echo ==================================================

IF NOT EXIST "venv" (
    echo [1/4] Creating python virtual environment...
    python -m venv venv
) ELSE (
    echo [1/4] Virtual environment 'venv' already exists.
)

echo [2/4] Activating virtual environment and installing dependencies...
call venv\Scripts\activate
python -m pip install --upgrade pip
pip install -r requirements.txt

echo [3/4] Training the Machine Learning Model...
python src\train.py

echo [4/4] Starting the FastAPI server...
echo The server will run on http://127.0.0.1:8000
echo Send a POST request to http://127.0.0.1:8000/predict
uvicorn app:app --reload
