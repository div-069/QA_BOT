from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

# Initialize FastAPI app
app = FastAPI()

# Enable CORS so frontend can communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory Q/A storage
qa_pairs = {
    "hello": "Hi there! How can I help you?",
    "how are you?": "I'm just a bot, but I'm doing fine!"
}

# Request model for chat
class ChatRequest(BaseModel):
    message: str

# Request model for adding new Q/A
class AddQAPairRequest(BaseModel):
    question: str
    answer: str

# Chat endpoint
@app.post("/chat")
async def chat(data: ChatRequest):
    user_msg = data.message.lower()
    reply = qa_pairs.get(user_msg, "Sorry, I don't know the answer to that yet.")
    return {"reply": reply}

# Add new Q/A endpoint
@app.post("/add")
async def add_qa_pair(data: AddQAPairRequest):
    question = data.question.lower()
    answer = data.answer
    if question in qa_pairs:
        return {"status": "exists", "message": "This question already exists."}
    qa_pairs[question] = answer
    return {"status": "success", "message": "Q/A pair added successfully."}

# Root endpoint for testing
@app.get("/")
async def root():
    return {"message": "Backend is running!"}
