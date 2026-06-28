# Quick Start Guide

## 🚀 Fast Setup (5 minutes)

### 1. Start MongoDB
```bash
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl start mongod
```

### 2. Start Backend
```bash
cd backend
./mvnw spring-boot:run
# Wait for "Started FakeNewsDetectionApplication"
```

### 3. Start ML Service
```bash
cd ml
pip install -r requirements.txt
python api/flask_api.py
# Wait for "Running on http://0.0.0.0:5000"
```

### 4. Start Frontend
```bash
cd frontend
npm install
npm run dev
# Open http://localhost:3000
```

## 📝 First Time Setup

### Create Dataset
```bash
cd ml
python data/create_dataset.py
```

### Import to MongoDB
```bash
python data/import_to_mongodb.py
```

### Train Models (Optional)
```bash
python training/train_models.py
```

## 🎯 Test the System

1. **Open**: http://localhost:3000
2. **Navigate to**: Public Portal
3. **Enter text**: "Breaking: Scientists discover shocking conspiracy about vaccines."
4. **Click**: "Check News"
5. **See**: Prediction result

## 🔍 Verify Everything Works

- ✅ Backend: http://localhost:8080/api/health (if implemented)
- ✅ ML API: http://localhost:5000/health
- ✅ Frontend: http://localhost:3000
- ✅ MongoDB: Check with MongoDB Compass or CLI

## 📊 Access Portals

- Home: http://localhost:3000/
- Admin: http://localhost:3000/admin
- Data Scientist: http://localhost:3000/data-scientist
- Analyst: http://localhost:3000/analyst
- Public: http://localhost:3000/public

## ⚡ Troubleshooting

**Port already in use?**
- Change ports in config files

**MongoDB connection error?**
- Check MongoDB is running
- Verify connection string in `application.properties`

**Models not loading?**
- Train models first: `python ml/training/train_models.py`
- Check `ml/models/saved/` directory

**Frontend not connecting to backend?**
- Check CORS settings
- Verify backend is running on port 8080
- Check browser console for errors

