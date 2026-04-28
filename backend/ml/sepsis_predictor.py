import sys
import pandas as pd
import numpy as np
import xgboost as xgb
import shap
import json
import joblib
from sklearn.preprocessing import StandardScaler
import warnings
warnings.filterwarnings('ignore')

# Load trained model (you'll train this first)
try:
    model = joblib.load('sepsis_model.pkl')
    scaler = joblib.load('scaler.pkl')
    explainer = joblib.load('shap_explainer.pkl')
except:
    print(json.dumps({"error": "Model not found. Please train first."}))
    sys.exit(1)

def preprocess_data(file_path):
    df = pd.read_csv(file_path)
    
    # Feature engineering for sepsis prediction
    features = [
        'HR', 'O2Sat', 'Temp', 'SBP', 'MAP', 'DBP', 'Resp', 'Age', 
        'Albumin', 'BUN', 'Lactate', 'WBC', 'Glucose', 'SO2', 'FiO2'
    ]
    
    # Handle missing values
    df[features] = df[features].fillna(df[features].mean())
    
    X = df[features].values
    X_scaled = scaler.transform(X)
    
    return X_scaled

def predict_sepsis(file_path):
    try:
        X = preprocess_data(file_path)
        predictions = model.predict_proba(X)[:, 1] * 100  # Risk percentage
        
        # SHAP explanations for first prediction
        shap_values = explainer(X[:1])
        feature_importance = dict(zip([
            'HR', 'O2Sat', 'Temp', 'SBP', 'MAP', 'DBP', 'Resp', 'Age', 
            'Albumin', 'BUN', 'Lactate', 'WBC', 'Glucose', 'SO2', 'FiO2'
        ], shap_values.values[0].sum(0)))
        
        results = []
        for i, risk in enumerate(predictions):
            category = "Low" if risk < 33 else "Medium" if risk < 66 else "High"
            results.append({
                "patient_id": i + 1,
                "risk_score": round(risk, 2),
                "risk_category": category,
                "feature_importance": feature_importance
            })
        
        return {
            "predictions": results,
            "summary": {
                "high_risk": len([r for r in results if r["risk_category"] == "High"]),
                "medium_risk": len([r for r in results if r["risk_category"] == "Medium"]),
                "low_risk": len([r for r in results if r["risk_category"] == "Low"])
            }
        }
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    file_path = sys.argv[1]
    result = predict_sepsis(file_path)
    print(json.dumps(result))