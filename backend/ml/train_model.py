import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.metrics import roc_auc_score
from sklearn.preprocessing import StandardScaler   # ✅ FIXED
import xgboost as xgb
import joblib

# Generate synthetic data
np.random.seed(42)
n_samples = 10000

data = {
    'HR': np.random.normal(85, 15, n_samples),
    'O2Sat': np.random.normal(98, 2, n_samples),
    'Temp': np.random.normal(98.6, 1, n_samples),
    'SBP': np.random.normal(120, 20, n_samples),
    'sepsis': np.random.choice([0, 1], n_samples, p=[0.9, 0.1])
}

df = pd.DataFrame(data)

X = df.drop('sepsis', axis=1)
y = df['sepsis']

# Split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Scale
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Model
model = xgb.XGBClassifier(
    n_estimators=100,
    learning_rate=0.1,
    max_depth=6,
    random_state=42
)

model.fit(X_train_scaled, y_train)

# Save model + scaler
joblib.dump(model, 'sepsis_model.pkl')
joblib.dump(scaler, 'scaler.pkl')

# Evaluate
y_pred_prob = model.predict_proba(X_test_scaled)[:, 1]
print("Model trained and saved!")
print(f"AUC Score: {roc_auc_score(y_test, y_pred_prob):.3f}")