
import numpy as np
import pandas as pd
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Dropout, BatchNormalization
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import joblib

def build_lstm_model(input_shape):
    model = Sequential([
        LSTM(128, input_shape=input_shape, return_sequences=True),
        Dropout(0.2),
        BatchNormalization(),
        LSTM(64),
        Dropout(0.2),
        Dense(32, activation='relu'),
        Dense(1, activation='sigmoid')
    ])
    
    model.compile(
        loss='binary_crossentropy',
        optimizer='adam',
        metrics=['accuracy']
    )
    return model

def train_model(data_path):
    # Load dataset (expected columns: feature1, feature2, ..., label)
    # Data should be pre-sequenced or preprocessed into (N, TimeSteps, Features)
    df = pd.read_csv(data_path)
    
    # Placeholder: Assuming X is already shaped correctly
    # X = np.load('X_processed.npy')
    # y = np.load('y_labels.npy')
    
    # Dummy data for script structure
    X = np.random.rand(1000, 100, 5)
    y = np.random.randint(0, 2, 1000)
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
    
    model = build_lstm_model((X.shape[1], X.shape[2]))
    
    print("Starting Training...")
    history = model.fit(
        X_train, y_train,
        epochs=50,
        batch_size=32,
        validation_split=0.1,
        verbose=1
    )
    
    # Evaluate
    loss, accuracy = model.evaluate(X_test, y_test)
    print(f"Test Accuracy: {accuracy*100:.2f}%")
    
    # Save Model
    model.save('ml/passive_captcha_model.h5')
    print("Model saved to ml/passive_captcha_model.h5")

if __name__ == "__main__":
    # In practice: train_model('datasets/behavior_data.csv')
    print("ML Training Script Loaded.")
