# 🌐 Global Insights Visualization Dashboard  
### MERN Stack • Tailwind CSS • Chart.js • Multi-Theme Dashboard

This is a **professional data analytics dashboard** built using the **MERN Stack**.  
It visualizes complex global datasets including:

- Intensity  
- Likelihood  
- Relevance  
- Topic  
- Sector  
- Region  
- Country  
- City  
- PESTLE  
- End Year  

The project includes beautiful UI, animated charts, multi-theme system, and interactive filters.

---

# 🚀 Features

### 🎨 **Frontend (React + Tailwind CSS)**
- Modern **Glassmorphism UI**
- **Light, Dark & System Auto Theme**
- Animated charts with gradients
- Interactive filters sidebar
- Dynamic KPI cards
- Fully responsive
- Smooth UI transitions

### ⚙️ **Backend (Node + Express)**
- Clean REST API
- MongoDB + Mongoose
- Dynamic query-based filtering
- Seeder script to import JSON dataset

### 🗄️ **Database (MongoDB)**
- JSON dataset imported to MongoDB
- Supports large-scale datasets
- Indexed fields for fast filtering

---

# 🛠️ Tech Stack

| Layer | Technologies |
|-------|--------------|
| Frontend | React.js, Vite, Tailwind CSS, Chart.js |
| Backend  | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Others   | Axios, Context API |

---

# 📂 Folder Structure

```project/
│
├── backend/
│ ├── server.js
│ ├── config/
│ │ └── db.js
│ ├── models/
│ │ └── Insight.js
│ ├── seed/
│ │ └── seed.js
│ └── jsondata.json
│
├── frontend/
│ ├── src/
│ │ ├── App.jsx
│ │ ├── ThemeContext.jsx
│ │ ├── api.js
│ │ ├── index.css
│ │ ├── components/
│ │ │ ├── Filters.jsx
│ │ │ ├── KpiCards.jsx
│ │ │ └── Charts/
│ │ │ ├── IntensityByCountryChart.jsx
│ │ │ ├── LikelihoodByYearChart.jsx
│ │ │ └── TopicBubbleChart.jsx
│ ├── index.html
│ ├── tailwind.config.cjs
│ └── package.json
│
└── README.md

```
---

# ⚙️ Installation & Setup

## 📌 1. Clone Project

```bash
git clone https://github.com/your-username/your-repo-name.git
```

## 2. 🖥️ Backend Setup

### Go to backend folder:
```
cd backend
npm install
```
### Create .env (optional)
```
MONGO_URI=mongodb://127.0.0.1:27017/insights_db
Import JSON data to MongoDB
node seed/seed.js

Start Backend
node server.js


Backend URL:

http://localhost:5000
```

## 3.🖥️ Frontend Setup

### Go to frontend folder:
```
cd frontend
npm install
npm run dev


Frontend will run on:

http://localhost:5173

```

## 🔌 API Routes
📍 Get Metadata (for filter dropdowns)
GET /api/meta


### Response includes:

topics

sectors

regions

pestles

sources

swots

countries

cities

endYears



## 📍 Get Insights with Filters
GET /api/insights?topic=oil&region=Asia&end_year=2025


Supported Query Parameters:

Parameter	Description
end_year	filter by end year
topic	any topic
sector	economic sector
region	region name
pestle	PEST analysis field
swot	SWOT category
source	data source
country	filter by country
city	filter by city
minIntensity	minimum intensity
🎨 Theme System
Theme	Description
🌙 Dark	Glassmorphism + neon charts
☀️ Light	Clean white UI
💻 System	Auto-detect based on OS

Switch theme using animated buttons in header.

📊 Visualizations
📌 Available Graphs

Intensity by Country (Bar Graph)

Likelihood Trend by Year (Line Graph)

Topic-wise Intensity & Relevance (Dual Bar Graph)

Live KPI Cards (Avg Intensity, Likelihood, Countries count, etc.)

### 📌 Chart Features

✔ Theme-aware colors
✔ Gradient backgrounds
✔ Smooth animations
✔ Auto updating with filters


### 🚀 GitHub Upload Guide
Step 1 — Open Terminal in Project Root
git init
git add .
git commit -m "Initial commit with full dashboard"

Step 2 — Set GitHub Repo URL
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

Step 3 — Push Code
git push -u origin main