from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import spacy
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import re

app = FastAPI()
nlp = spacy.load("en_core_web_sm")

class AnalysisRequest(BaseModel):
    resume_text: str
    job_description: str

def clean_text(text):
    text = text.lower()
    text = re.sub(r'[^a-zA-Z0-9\s]', '', text)
    return text

def extract_skills(text):
    doc = nlp(text)
    # Extract entities that look like skills (ORG, PRODUCT, WORK_OF_ART usually catch tech stack)
    # This is a basic implementation. For production, use a dedicated skill database/matcher
    skills = []
    for ent in doc.ents:
        if ent.label_ in ["ORG", "PRODUCT", "Language", "GPE"]: 
             skills.append(ent.text)
    
    # Also simple noun chunks
    for chunk in doc.noun_chunks:
        if len(chunk.text.split()) < 3:
            skills.append(chunk.text)
            
    return list(set([s.lower() for s in skills]))

@app.post("/analyze")
def analyze(data: AnalysisRequest):
    cleaned_resume = clean_text(data.resume_text)
    cleaned_jd = clean_text(data.job_description)

    # 1. Calculate Cosine Similarity (TF-IDF)
    vectorizer = TfidfVectorizer(stop_words='english')
    try:
        tfidf_matrix = vectorizer.fit_transform([cleaned_resume, cleaned_jd])
        match_score = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0]
        score_percent = round(match_score * 100)
    except:
        score_percent = 0

    # 2. Extract Keywords using SpaCy
    jd_skills = extract_skills(data.job_description)
    resume_skills = extract_skills(data.resume_text)

    # Find matches and missing
    matches = [skill for skill in jd_skills if skill in cleaned_resume]
    missing = [skill for skill in jd_skills if skill not in cleaned_resume]

    return {
        "score": score_percent,
        "matches": list(set(matches))[:15], # Limit to top 15 for UI
        "missing": list(set(missing))[:15]
    }

@app.get("/health")
def health():
    return {"status": "ok"}
