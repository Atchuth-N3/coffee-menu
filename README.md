# ☕ The Great Coffee Rating App

A full-stack web application where users can browse and vote for their favourite coffee drinks. Prices are displayed in **Indian Rupees (₹)**. Votes are persisted in an SQLite database via a Python/Flask backend.

---

## 📁 Project Structure

```
coffee-rating-app/
├── backend/
│   ├── app.py            ← Flask REST API
│   ├── requirements.txt  ← Python dependencies
│   └── coffee.db         ← SQLite database (auto-created on first run)
├── frontend/
│   ├── index.html        ← Main HTML page
│   └── static/
│       ├── css/
│       │   └── style.css ← Full stylesheet
│       └── js/
│           └── app.js    ← Frontend logic (fetch + DOM)
└── README.md
```

---

## 🚀 Setup & Running

### Prerequisites
- Python 3.9 or above
- A modern web browser
- VS Code (recommended) or any editor

---

### Step 1 — Set up the Backend

Open a terminal inside the `backend/` folder:

```bash
cd backend

# Create a virtual environment (recommended)
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# macOS / Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the Flask server
python app.py
```

You should see:
```
✅ Database initialised.
🚀 Server running at http://localhost:5000
```

---

### Step 2 — Open the Frontend

**Option A — Just open the file:**  
Double-click `frontend/index.html` to open it in your browser.

**Option B — VS Code Live Server (recommended):**  
1. Install the **Live Server** extension in VS Code  
2. Right-click `index.html` → **Open with Live Server**

> ⚠️ The frontend talks to `http://localhost:5000`. Both the backend and frontend must be running at the same time.

---

## 🔌 API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/api/coffees` | Fetch all coffees sorted by votes |
| POST | `/api/coffees/:id/vote` | Increment vote count for a coffee |
| POST | `/api/coffees/:id/unvote` | Decrement vote count (min 0) |

---

## ✨ Features

- **Vote & Unvote** — Toggle your vote; state tracked per browser session
- **Live vote bar** — Visual progress bar shows relative popularity
- **INR pricing** — All prices displayed in ₹
- **Rank medals** — 🥇🥈🥉 for the top 3
- **Toast notifications** — Feedback on every interaction
- **Floating total** — Running vote total in the header
- **Fully responsive** — Works on mobile and desktop

---

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | HTML5, CSS3, Vanilla JS |
| Backend | Python 3, Flask, Flask-CORS |
| Database | SQLite (via Python's built-in `sqlite3`) |
| Fonts | Google Fonts — Playfair Display + DM Sans |
