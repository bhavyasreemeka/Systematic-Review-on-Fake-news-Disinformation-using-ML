# Project Structure

```
AIML_7/
├── frontend/                          # React + Vite Frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx              # Landing page
│   │   │   ├── Admin/
│   │   │   │   └── AdminPortal.tsx   # Admin portal
│   │   │   ├── DataScientist/
│   │   │   │   └── DataScientistPortal.tsx  # Data scientist portal
│   │   │   ├── Analyst/
│   │   │   │   └── AnalystPortal.tsx       # Analyst portal
│   │   │   └── Public/
│   │   │       └── PublicPortal.tsx         # Public portal
│   │   ├── components/
│   │   │   └── Layout.tsx            # Main layout with navigation
│   │   ├── services/
│   │   │   └── api.ts                # API service layer
│   │   ├── App.tsx                   # Main app component
│   │   ├── main.tsx                  # Entry point
│   │   └── index.css                 # Global styles
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
│
├── backend/                           # Spring Boot Backend
│   ├── src/main/java/com/fakenews/
│   │   ├── FakeNewsDetectionApplication.java
│   │   ├── config/
│   │   │   └── CorsConfig.java       # CORS configuration
│   │   ├── controller/               # REST Controllers
│   │   │   ├── NewsController.java
│   │   │   ├── PredictionController.java
│   │   │   ├── ModelController.java
│   │   │   ├── DatasetController.java
│   │   │   └── LogsController.java
│   │   ├── service/
│   │   │   └── MLService.java        # ML service integration
│   │   ├── repository/               # MongoDB Repositories
│   │   │   ├── NewsArticleRepository.java
│   │   │   ├── PredictionRepository.java
│   │   │   └── ModelMetricsRepository.java
│   │   └── model/                    # MongoDB Models
│   │       ├── NewsArticle.java
│   │       ├── Prediction.java
│   │       └── ModelMetrics.java
│   ├── src/main/resources/
│   │   └── application.properties    # Configuration
│   └── pom.xml
│
├── ml/                                # Python AIML Module
│   ├── models/
│   │   ├── random_forest.py          # Random Forest model
│   │   ├── lstm_model.py             # LSTM model
│   │   └── saved/                    # Saved trained models
│   ├── preprocessing/
│   │   └── text_preprocessor.py      # Text preprocessing
│   ├── training/
│   │   └── train_models.py           # Model training script
│   ├── data/
│   │   ├── create_dataset.py         # Dataset creation
│   │   └── import_to_mongodb.py      # MongoDB import script
│   ├── api/
│   │   └── flask_api.py              # Flask REST API
│   ├── predict.py                    # Prediction module
│   ├── requirements.txt
│   └── README.md
│
├── data/                              # Dataset files
│   └── .gitkeep
│
├── README.md                          # Main project README
├── SETUP.md                           # Setup instructions
├── PROJECT_STRUCTURE.md               # This file
└── .gitignore
```

## Key Components

### Frontend (React + Vite)
- **4 Portals**: Admin, Data Scientist, Analyst, Public User
- **UI Framework**: Tailwind CSS with custom color scheme
- **Charts**: Recharts for data visualization
- **Routing**: React Router for navigation

### Backend (Spring Boot)
- **REST APIs**: Full CRUD operations
- **Database**: MongoDB integration
- **Security**: JWT authentication (ready for implementation)
- **CORS**: Configured for frontend communication

### AIML Module (Python)
- **Random Forest**: TF-IDF vectorization + classification
- **LSTM**: Sequential pattern learning
- **Preprocessing**: Text cleaning, tokenization, stop-word removal
- **API**: Flask REST API for model serving

### Database (MongoDB)
- **Collections**:
  - `news_articles`: News dataset
  - `predictions`: Prediction history
  - `model_metrics`: Model performance metrics
  - `logs`: System logs
  - `users`: User management (future)

## Data Flow

1. **Dataset Creation**: `ml/data/create_dataset.py` → JSON/CSV
2. **MongoDB Import**: `ml/data/import_to_mongodb.py` → MongoDB
3. **Model Training**: `ml/training/train_models.py` → Saved models
4. **Prediction**: Frontend → Backend → ML Service → Model → Result
5. **Metrics**: Model → MongoDB → Backend → Frontend (Charts)

## Technology Stack Summary

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, TypeScript, Tailwind CSS, Recharts |
| Backend | Java 17, Spring Boot 3.2, MongoDB |
| AIML | Python 3.9+, Scikit-learn, TensorFlow/Keras, NLTK |
| Database | MongoDB 6+ |
| APIs | REST (Spring Boot), Flask (Python) |

