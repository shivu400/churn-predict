# 🚀 AI Customer Churn Predictor

Hey there! Thanks for dropping by. 

This repository contains my solution for the **Customer Churn Prediction Assessment**. I've built a complete, end-to-end Machine Learning pipeline that not only trains and evaluates a Churn Prediction model but also serves it through a high-performance **FastAPI** backend and a sleek, modern **React** frontend.

I approached this project with a software engineering mindset, ensuring the code is modular, well-documented, and production-ready.

---

## ✨ Features
1. **Robust ML Pipeline**: Instead of standard standalone functions, I leveraged `scikit-learn`'s `Pipeline` and `ColumnTransformer` to neatly tie together missing value imputation, one-hot encoding, and numerical scaling. This effortlessly prevents data leakage and ensures zero code duplication between training and inference!
2. **Lightning-fast API**: The backend is powered by FastAPI and Pydantic. It automatically handles requests and strictly validates input payloads, returning helpful validation errors if something is misconfigured.
3. **Glassmorphic React Frontend**: The interface is fully decoupled, built with Vite and React. It features a responsive layout, a dynamic CSS-only animated background, and smooth micro-interactions that feel incredibly polished and premium.

---

## 🛠️ Tech Stack
- **Machine Learning**: Python, Pandas, Scikit-Learn
- **Backend API**: FastAPI, Uvicorn, Pydantic
- **Frontend**: React.js, Vite, Vanilla CSS 

---

## 💻 How to Run It Locally

### 1. Backend (FastAPI)
First, let's get the Machine Learning API up and running!
```bash
# 1. Create a virtual environment
python -m venv venv

# 2. Activate it (Windows)
.\venv\Scripts\activate

# 3. Install the dependencies
pip install -r requirements.txt

# 4. Train the AI Model (this generates the .pkl binary file)
python src/train.py

# 5. Start the server!
uvicorn app:app --reload
```
*The backend API will be available at [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).*

### 2. Frontend (React)
Leave the backend running, open a **new terminal tab**, and navigate into the `frontend` folder.
```bash
cd frontend

# 1. Install Node modules
npm install

# 2. Start the Vite development server
npm run dev
```
*Your React app is now live at [http://localhost:3000](http://localhost:3000)! You can now interact with the AI model.*

---

## 🧠 Approach & Thought Process
When designing this, I wanted to build more than just a simple script. 
- **Data Preprocessing**: I noticed the dataset contained optional variables (like `tenure`, `support_calls`) and occasionally missing values. I configured `SimpleImputer` inside my pipeline to automatically fill these gaps with the median, meaning the API won't crash if a user leaves a non-mandatory field blank.
- **Model Choice**: A **Random Forest Classifier** was utilized because it beautifully balances high accuracy with explainability. It captures non-linear relationships out-of-the-box and performs wonderfully on tabular business metrics like the ones provided.
- **Extensibility**: The API and the frontend are fully decoupled using standard REST standards and CORS policies. This means we could effortlessly deploy the frontend to a provider like Vercel, and the backend to Render, without refactoring a single line of logic!

Let me know if you have any questions. I hope you enjoy reviewing the code as much as I enjoyed writing it!
