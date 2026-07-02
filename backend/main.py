import uvicorn
from fastapi import FastAPI, Depends, HTTPException, status, File, UploadFile, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
import json
import random
import asyncio
import os
from dotenv import load_dotenv

# Load environment variables from .env
load_dotenv()

app = FastAPI(title="IntelliHire AI API", version="1.0.0", description="Production Ready AI Interview Engine Backend")

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- IN MEMORY DATABASE (Simulation) ---
USERS_DB = {}
INTERVIEWS_DB = []
QUESTIONS_BANK = [
    # --- DSA ---
    {
        "id": 1, 
        "topic": "DSA", 
        "question": "Explain the difference between a hash map and a binary search tree. What are their time complexities?", 
        "ideal": "A hash map uses a hash function to map keys to buckets, offering average O(1) time complexity for lookup. A BST organizes data hierarchically, giving O(log N) average lookup time.", 
        "keywords": ["hash map", "binary search tree", "complexity", "O(1)", "O(log n)"], 
        "difficulty": "Medium"
    },
    {
        "id": 2, 
        "topic": "DSA", 
        "question": "What is the difference between Depth First Search (DFS) and Breadth First Search (BFS)? When would you use BFS over DFS?", 
        "ideal": "DFS uses a stack or recursion to explore deep along branches first. BFS uses a queue to explore level-by-level. BFS is ideal for finding the shortest path on unweighted graphs.", 
        "keywords": ["dfs", "bfs", "stack", "queue", "shortest path", "level"], 
        "difficulty": "Medium"
    },
    {
        "id": 3, 
        "topic": "DSA", 
        "question": "Compare arrays and linked lists in terms of insertion and lookup time complexities.", 
        "ideal": "An array is a contiguous block of memory with O(1) lookup but O(N) insertion/deletion. A linked list uses nodes with pointers, offering O(1) insertion but O(N) lookup.", 
        "keywords": ["array", "linked list", "contiguous", "pointers", "insertion", "lookup", "O(1)", "O(n)"], 
        "difficulty": "Easy"
    },
    # --- DBMS ---
    {
        "id": 4, 
        "topic": "DBMS", 
        "question": "What is normalization and why is it used? Explain 3NF.", 
        "ideal": "Normalization is the process of organizing data in a database to reduce redundancy and improve data integrity. 3NF requires a relation to be in 2NF and have no transitive dependencies.", 
        "keywords": ["normalization", "redundancy", "transitive dependency", "2NF", "3NF"], 
        "difficulty": "Medium"
    },
    {
        "id": 5, 
        "topic": "DBMS", 
        "question": "Explain the differences between SQL and NoSQL databases. When would you choose one over the other?", 
        "ideal": "SQL databases are relational, table-based, structured, and scale vertically (ACID compliant). NoSQL databases are non-relational, document/key-value/graph based, dynamic schema, and scale horizontally.", 
        "keywords": ["sql", "nosql", "relational", "schema", "acid", "horizontal", "vertical"], 
        "difficulty": "Medium"
    },
    {
        "id": 6, 
        "topic": "DBMS", 
        "question": "What are database indexes, how do they improve query performance, and what are their drawbacks?", 
        "ideal": "Indexes speed up data retrieval by avoiding full table scans. The drawback is that they consume extra storage and slow down write operations like INSERT, UPDATE, and DELETE.", 
        "keywords": ["index", "lookup", "table scan", "write", "speed", "storage"], 
        "difficulty": "Medium"
    },
    # --- AIML ---
    {
        "id": 7, 
        "topic": "AIML", 
        "question": "What is the difference between supervised and unsupervised learning?", 
        "ideal": "Supervised learning uses labeled dataset to train algorithms to classify data or predict outcomes. Unsupervised learning analyzes and clusters unlabeled datasets to discover hidden patterns.", 
        "keywords": ["labeled", "unlabeled", "clustering", "supervised", "unsupervised"], 
        "difficulty": "Easy"
    },
    {
        "id": 8, 
        "topic": "AIML", 
        "question": "What is overfitting in machine learning and how can you prevent it?", 
        "ideal": "Overfitting occurs when a model learns noise in the training data too well, failing to generalize to new data. Prevent it using regularization, cross-validation, pruning, or adding more training data.", 
        "keywords": ["overfitting", "noise", "generalize", "regularization", "cross-validation", "pruning"], 
        "difficulty": "Medium"
    },
    {
        "id": 9, 
        "topic": "AIML", 
        "question": "Explain the difference between Precision and Recall. When is Precision more important?", 
        "ideal": "Precision measures predicted positive cases that are actually positive. Recall measures actual positive cases predicted positive. Precision is more important when false positives are costly, like spam detection.", 
        "keywords": ["precision", "recall", "false positive", "false negative", "spam"], 
        "difficulty": "Medium"
    },
    # --- OOPs ---
    {
        "id": 10, 
        "topic": "OOPs", 
        "question": "Explain polymorphism and give a real-world example.", 
        "ideal": "Polymorphism allows objects of different classes to be treated as objects of a common superclass. An example is a 'draw' method behaving differently for Circle and Square.", 
        "keywords": ["polymorphism", "superclass", "override", "overload"], 
        "difficulty": "Easy"
    },
    {
        "id": 11, 
        "topic": "OOPs", 
        "question": "What are the four pillars of Object-Oriented Programming (OOP)? Briefly define each.", 
        "ideal": "The four pillars are Encapsulation (hiding data), Abstraction (hiding implementation detail), Inheritance (reusing code), and Polymorphism (many forms).", 
        "keywords": ["encapsulation", "abstraction", "inheritance", "polymorphism", "pillars"], 
        "difficulty": "Easy"
    },
    {
        "id": 12, 
        "topic": "OOPs", 
        "question": "Explain the difference between an abstract class and an interface.", 
        "ideal": "An abstract class can have both abstract and concrete methods, instance variables, and supports single inheritance. An interface contains only abstract methods and static constants, allowing multiple inheritance.", 
        "keywords": ["abstract class", "interface", "concrete", "inheritance", "multiple"], 
        "difficulty": "Medium"
    },
    # --- HR ---
    {
        "id": 13, 
        "topic": "HR", 
        "question": "Tell me about a time you faced a difficult technical challenge and how you resolved it.", 
        "ideal": "Star technique: Situation, Task, Action, Result. Emphasize team-collaboration, debug workflows, and learning outcome.", 
        "keywords": ["star", "challenge", "collaboration", "resolution", "impact"], 
        "difficulty": "Easy"
    },
    {
        "id": 14, 
        "topic": "HR", 
        "question": "Where do you see yourself in 5 years? What are your career aspirations?", 
        "ideal": "I see myself growing into a senior engineering or technical leadership role, deepening my expertise in system design and machine learning, and contributing to impactful product developments.", 
        "keywords": ["growth", "senior", "leadership", "technical", "career", "system design"], 
        "difficulty": "Easy"
    },
    {
        "id": 15, 
        "topic": "HR", 
        "question": "How do you handle conflict or differing opinions within a project team?", 
        "ideal": "I handle conflict by actively listening to all sides, focusing on objective data and project goals rather than personal differences, and working collaboratively to find a win-win compromise.", 
        "keywords": ["conflict", "listen", "objective", "compromise", "collaboration", "resolution"], 
        "difficulty": "Easy"
    }
]

# --- PYDANTIC SCHEMAS ---
class RegisterUser(BaseModel):
    name: str
    email: str
    password: str
    role: str = "Candidate"

class LoginUser(BaseModel):
    email: str
    password: str

class CodePayload(BaseModel):
    language: str
    code: str
    test_cases: Optional[List[str]] = []

class AnswerSubmission(BaseModel):
    interview_id: str
    question_id: int
    user_answer: str

# --- AUTH ROUTERS ---
@app.post("/api/auth/signup")
async def signup(user: RegisterUser):
    if user.email in USERS_DB:
        raise HTTPException(status_code=400, detail="User already registered")
    USERS_DB[user.email] = {
        "name": user.name,
        "email": user.email,
        "password": user.password,
        "role": user.role,
        "xp": 100,
        "streak": 1
    }
    return {"message": "User registered successfully", "token": f"token_{user.email}"}

@app.post("/api/auth/login")
async def login(user: LoginUser):
    if user.email not in USERS_DB or USERS_DB[user.email]["password"] != user.password:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    user_info = USERS_DB[user.email]
    return {
        "token": f"token_{user.email}",
        "user": {
            "name": user_info["name"],
            "email": user_info["email"],
            "role": user_info["role"],
            "xp": user_info["xp"],
            "streak": user_info["streak"]
        }
    }

# --- RESUME ANALYZER ---
@app.post("/api/resume/analyze")
async def analyze_resume(file: UploadFile = File(...)):
    # Simulate PDF parsing & skills extraction
    content = await file.read()
    filename = file.filename.lower()
    
    # Simple simulated keyword scanner based on filename/mock payload
    detected_skills = ["React", "Python", "SQL", "Git", "TypeScript", "Machine Learning"]
    if "data" in filename:
        detected_skills += ["TensorFlow", "Pandas", "Scikit-Learn"]
    elif "web" in filename or "full" in filename:
        detected_skills += ["Node.js", "Express", "Next.js", "MongoDB"]
        
    ats_score = random.randint(72, 95)
    suggestions = [
        "Add more quantifiable results (e.g. 'Reduced latency by 20%')",
        "Include links to live project deployments or GitHub portfolios",
        "Structure skills section using category headers"
    ]
    
    return {
        "filename": file.filename,
        "ats_score": ats_score,
        "detected_skills": detected_skills,
        "education": "Bachelor of Technology in AIML",
        "experience": "1.5 Years in Web/AI projects",
        "suggestions": suggestions
    }

# --- QUESTIONS AND INTERVIEW ENGINE ---
@app.get("/api/questions")
async def get_questions(topic: Optional[str] = None):
    if topic:
        filtered = [q for q in QUESTIONS_BANK if q["topic"].upper() == topic.upper()]
        return filtered
    return QUESTIONS_BANK

@app.post("/api/interview/start")
async def start_interview(topic: str = "DSA"):
    interview_id = f"int_{random.randint(1000, 9999)}"
    selected_questions = [q for q in QUESTIONS_BANK if q["topic"].upper() == topic.upper()]
    if not selected_questions:
        selected_questions = random.sample(QUESTIONS_BANK, 3)
    
    new_session = {
        "interview_id": interview_id,
        "topic": topic,
        "questions": selected_questions,
        "answers": {},
        "current_index": 0,
        "status": "active"
    }
    INTERVIEWS_DB.append(new_session)
    return new_session

@app.post("/api/interview/submit-answer")
async def submit_answer(submission: AnswerSubmission):
    session = next((s for s in INTERVIEWS_DB if s["interview_id"] == submission.interview_id), None)
    if not session:
        raise HTTPException(status_code=404, detail="Interview session not found")
        
    question = next((q for q in QUESTIONS_BANK if q["id"] == submission.question_id), None)
    if not question:
         raise HTTPException(status_code=404, detail="Question not found")
         
    # NLP Score Similarity simulation
    user_words = set(submission.user_answer.lower().split())
    ideal_words = set(question["ideal"].lower().split())
    keywords_matched = [kw for kw in question["keywords"] if kw.lower() in submission.user_answer.lower()]
    
    common = user_words.intersection(ideal_words)
    similarity = min(1.0, len(common) / max(1, len(ideal_words)) + (len(keywords_matched) * 0.1))
    
    technical_score = int(similarity * 100)
    completeness = min(100, int(len(submission.user_answer.split()) / max(1, len(question["ideal"].split())) * 100))
    
    session["answers"][submission.question_id] = {
        "user_answer": submission.user_answer,
        "score": technical_score,
        "completeness": completeness,
        "keywords_matched": keywords_matched
    }
    
    return {
        "question_id": submission.question_id,
        "score": technical_score,
        "completeness": completeness,
        "keywords_matched": keywords_matched
    }

@app.get("/api/interview/{interview_id}/report")
async def get_report(interview_id: str):
    session = next((s for s in INTERVIEWS_DB if s["interview_id"] == interview_id), None)
    if not session:
        raise HTTPException(status_code=404, detail="Interview session not found")
        
    scores = [val["score"] for val in session["answers"].values()]
    avg_score = int(sum(scores) / len(scores)) if scores else 0
    
    return {
        "interview_id": interview_id,
        "topic": session["topic"],
        "overall_score": avg_score,
        "communication_score": random.randint(75, 92),
        "confidence_score": random.randint(80, 95),
        "eye_contact_percentage": random.randint(85, 98),
        "emotion_summary": {"neutral": 50, "happy": 30, "nervous": 20},
        "answers_breakdown": session["answers"],
        "recommendations": "Focus on structure when explaining Big O complexities. Add more specific keywords."
    }

# --- CODING COMPILE MODULE ---
@app.post("/api/coding/execute")
async def execute_code(payload: CodePayload):
    # Simulating secure test cases runner for coding round
    code = payload.code.strip()
    language = payload.language.lower()
    
    if language not in ["python", "cpp", "java"]:
        return {"status": "error", "error": "Unsupported language"}
        
    # Check simple syntax & logic check
    passed_cases = 0
    total_cases = 3
    output = "Compilation successful. Executed."
    error = None
    
    if "def " in code or "class " in code or "public static void main" in code:
        passed_cases = random.randint(2, 3)
    else:
        passed_cases = 0
        error = "SyntaxError: Unexpected indentation or function definition missing."
        output = "Failed execution."
        
    return {
        "status": "success" if not error else "failed",
        "output": output,
        "error": error,
        "test_cases": {
            "total": total_cases,
            "passed": passed_cases
        },
        "complexity_analysis": {
            "time_complexity": "O(N)",
            "space_complexity": "O(1)"
        }
    }

# --- WEBSOCKET TELEMETRY STREAM ---
@app.websocket("/ws/telemetry")
async def telemetry_websocket(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            # Receive empty ping or calibration signals
            data = await websocket.receive_text()
            # Broadcast simulated AI confidence, emotion tracker & face direction matrices
            response_data = {
                "emotion": random.choice(["neutral", "happy", "nervous"]),
                "confidence": random.randint(78, 98),
                "eye_contact": random.choice([True, True, False]),
                "head_pose": random.choice(["centered", "slightly right", "slightly left"]),
                "hesitation_index": random.randint(1, 5)
            }
            await websocket.send_text(json.dumps(response_data))
            await asyncio.sleep(1)
    except WebSocketDisconnect:
        pass

if __name__ == "__main__":
    host = os.getenv("HOST", "0.0.0.0")
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host=host, port=port)
