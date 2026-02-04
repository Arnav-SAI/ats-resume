# ATS + Human Resume Lab (Retro Edition)

A production-grade web platform that analyzes resumes against job descriptions using ATS-style parsing + human-readable insights. 
Now featuring a high-contrast **"Neobrutalist / Retro Lab"** design and a completely stateless, privacy-focused architecture.

## 🏗 System Architecture

```mermaid
graph TD
    Client[React Frontend (Retro UI)] -->|Multipart Form| Backend[Node/Express Backend]
    Backend -->|Text Extraction| TextUtils[PDF-Parse / Mammoth]
    Backend -->|Raw Text| NLP[Python NLP Service]
    NLP -->|Entity Recognition| SpaCy[SpaCy Models]
    NLP -->|Vector Similarity| Sklearn[Scikit-learn TF-IDF]
```

## 🚀 Tech Stack
- **Frontend**: React (Vite) + Tailwind CSS (Retro Config) + Lucide Icons
- **Backend**: Node.js + Express + Multer
- **NLP Service**: Python + FastAPI + spaCy + scikit-learn
- **Database**: None (Stateless architecture for maximum privacy)

## 📦 Features
1. **Resume Upload**: Supports PDF and DOCX formats.
2. **Real-time Parsing**: Extracts raw text to show you what the ATS sees.
3. **Advanced Matching**: 
   - **Cosine Similarity Score**: Mathematical relevance of your resume to the JD.
   - **Entity Extraction**: Detects missing specific Skills, Tools, and Org names using SpaCy.
4. **Retro UI**: A distinctive, high-contrast black/white aesthetic.

## 🛠 Local Setup (Manual)

Since this project runs multiple microservices, you need 3 terminal tabs.

### Tab 1: NLP Service (Python)
```bash
cd nlp-service
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python -m spacy download en_core_web_sm
uvicorn main:app --reload --port 8000
```

### Tab 2: Backend (Node.js)
```bash
cd backend
npm install
# Create a .env file with minimal config (PORT=3000)
npm start
```

### Tab 3: Frontend (React)
```bash
cd frontend
npm install
npm run dev
```

Then visit: **http://localhost:5173/**

## 🧠 ATS Assumptions
- **Parsing**: Standard chronological layouts work best.
- **Keywords**: We match exact entities (e.g. "React.js" vs "React").
- **Privacy**: No files are stored permanently. The system processes them in memory and deletes the temp file immediately.

## ⚖️ License
MIT License. Built for the ATS Human Resume Lab project.
