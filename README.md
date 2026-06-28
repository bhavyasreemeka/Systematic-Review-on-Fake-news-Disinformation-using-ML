# AI-Powered Fake News Detection & Analysis Platform

## 🎯 Project Overview

An intelligent platform that automatically detects fake news vs real news using Machine Learning (Random Forest) and Deep Learning (LSTM) algorithms. The system provides comprehensive analysis, model comparison, and real-time prediction capabilities.

## 🧠 AIML Core Algorithms

- **ML**: Random Forest with TF-IDF + linguistic features
- **DL**: LSTM for context & sequence learning
- **NLP**: TF-IDF, Tokenization for feature extraction
- **Metrics**: Accuracy, Precision, Recall, F1 Score

## 🏗️ System Architecture

```
React + Vite (Frontend)
        ↓
Java Spring Boot (Backend REST API)
        ↓
AIML Service Layer (Random Forest & LSTM)
        ↓
MongoDB (News Articles + Predictions + Metrics)
```

## 🧑‍💻 Tech Stack

### Frontend
- React + Vite
- Tailwind CSS
- Recharts (Graphs)
- Axios

### Backend
- Java 17
- Spring Boot
- REST APIs
- JWT Authentication

### Database
- MongoDB
  - `users`
  - `news_articles`
  - `predictions`
  - `model_metrics`
  - `logs`

### AIML
- Python
- Scikit-learn (Random Forest)
- TensorFlow/Keras (LSTM)
- NLTK/SpaCy

## 🧩 Portals

1. **Admin Portal**: Dataset upload, model training, system control
2. **Data Scientist Portal**: Dataset stats, training progress, model comparison, metrics
3. **Analyst/Moderator Portal**: Content analysis, prediction history
4. **Public User Portal**: Real-time news prediction

## 📂 Project Structure

```
AIML_7/
├── frontend/          # React + Vite application
├── backend/           # Spring Boot application
├── ml/               # Python AIML module
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Java 17
- Python 3.9+
- MongoDB 6+

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Backend Setup
```bash
cd backend
./mvnw spring-boot:run
```

### AIML Module Setup
```bash
cd ml
pip install -r requirements.txt
python training/train_models.py
```

## 📊 Model Training

- Random Forest: TF-IDF vectorization + classification
- LSTM: Token sequences + sequential learning
- Expected Performance:
  - RF: ~99% Accuracy
  - LSTM: ~97% Accuracy

## 📝 License

MIT

