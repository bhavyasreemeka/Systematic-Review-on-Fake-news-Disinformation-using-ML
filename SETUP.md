# Setup Instructions

## Prerequisites

- Node.js 18+ and npm
- Java 17
- Python 3.9+
- MongoDB 6+

## Step 1: Setup MongoDB

1. Install MongoDB from https://www.mongodb.com/try/download/community
2. Start MongoDB service:
   ```bash
   # Windows
   net start MongoDB
   
   # Linux/Mac
   sudo systemctl start mongod
   ```
3. MongoDB will run on `mongodb://localhost:27017`

## Step 2: Setup Backend (Spring Boot)

```bash
cd backend
# Maven will download dependencies automatically
./mvnw spring-boot:run
# Or on Windows:
mvnw.cmd spring-boot:run
```

Backend will run on `http://localhost:8080`

## Step 3: Setup AIML Module (Python)

```bash
cd ml
pip install -r requirements.txt

# Create dataset
python data/create_dataset.py

# Train models (optional - for better accuracy)
python training/train_models.py

# Start Flask API
python api/flask_api.py
```

Flask API will run on `http://localhost:5000`

## Step 4: Setup Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on `http://localhost:3000`

## Step 5: Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080/api
- **ML API**: http://localhost:5000

## Portals

1. **Home**: http://localhost:3000/
2. **Admin Portal**: http://localhost:3000/admin
3. **Data Scientist Portal**: http://localhost:3000/data-scientist
4. **Analyst Portal**: http://localhost:3000/analyst
5. **Public Portal**: http://localhost:3000/public

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in `backend/src/main/resources/application.properties`

### Python Dependencies
- Use virtual environment: `python -m venv venv`
- Activate: `source venv/bin/activate` (Linux/Mac) or `venv\Scripts\activate` (Windows)

### Port Conflicts
- Change ports in respective configuration files if needed

## Next Steps

1. Import dataset into MongoDB using the created JSON/CSV files
2. Train models with your dataset
3. Test predictions through the portals
4. Review model metrics in Data Scientist portal

