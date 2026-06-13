import os
import httpx
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse, HTMLResponse
from pydantic import BaseModel
from typing import List, Dict, Optional
from dotenv import load_dotenv
from pypdf import PdfReader
import io

# Load environment variables
load_dotenv()

# Configure FastAPI
app = FastAPI(title="J.A.R.V.I.S. API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For local dev ease, we can restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/", response_class=HTMLResponse)
def read_root():
    return """
    <html>
        <head>
            <title>J.A.R.V.I.S. API Core</title>
            <style>
                body {
                    background-color: #000000;
                    color: #e0f4ff;
                    font-family: sans-serif;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    height: 100vh;
                    margin: 0;
                    background-image: 
                        radial-gradient(circle at center, rgba(5, 13, 26, 0.8) 0%, rgba(0, 0, 0, 0.95) 100%),
                        repeating-linear-gradient(0deg, rgba(0, 200, 255, 0.02) 0px, rgba(0, 200, 255, 0.02) 1px, transparent 1px, transparent 30px),
                        repeating-linear-gradient(90deg, rgba(0, 200, 255, 0.02) 0px, rgba(0, 200, 255, 0.02) 1px, transparent 1px, transparent 30px);
                }
                .panel {
                    border: 1px solid rgba(0, 200, 255, 0.3);
                    padding: 40px;
                    background: rgba(8, 20, 40, 0.7);
                    border-radius: 4px;
                    text-align: center;
                    box-shadow: 0 0 20px rgba(0, 200, 255, 0.2), inset 0 0 10px rgba(0, 200, 255, 0.1);
                    backdrop-filter: blur(10px);
                    max-width: 500px;
                }
                h1 {
                    font-size: 2rem;
                    margin-bottom: 10px;
                    color: #00fff7;
                    text-shadow: 0 0 10px rgba(0, 255, 247, 0.5);
                    letter-spacing: 2px;
                }
                p {
                    color: #608fa8;
                    font-size: 1rem;
                    margin-bottom: 25px;
                }
                a {
                    color: #00fff7;
                    text-decoration: none;
                    font-weight: bold;
                    border: 1px solid #00c8ff;
                    padding: 12px 24px;
                    display: inline-block;
                    transition: all 0.3s;
                    letter-spacing: 1.5px;
                    background: rgba(0, 200, 255, 0.05);
                }
                a:hover {
                    background: rgba(0, 255, 247, 0.2);
                    box-shadow: 0 0 15px rgba(0, 255, 247, 0.4);
                    border-color: #00fff7;
                }
            </style>
        </head>
        <body>
            <div class="panel">
                <h1>⚡ J.A.R.V.I.S. API Server</h1>
                <p>System status is ONLINE. Uvicorn service is operating correctly on port 8000.</p>
                <p>To access the visual holographic HUD interface, open the frontend deployment port (5173):</p>
                <a href="http://localhost:5173">OPEN HUD INTERFACE (Port 5173)</a>
            </div>
        </body>
    </html>
    """

# Initialize Gemini Client (configures itself using env variables)
import gemini_client

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    message: str
    history: List[ChatMessage]

@app.get("/api/health")
def health_check():
    """Check if the backend is running and the Gemini API key is configured."""
    has_api_key = gemini_client.get_client_status()
    return {
        "status": "online",
        "api_key_configured": has_api_key,
        "message": "J.A.R.V.I.S. system is online." if has_api_key else "J.A.R.V.I.S. is offline. Missing GEMINI_API_KEY."
    }

@app.post("/api/chat")
async def chat_endpoint(request: ChatRequest):
    """Chat endpoint supporting SSE streaming."""
    # Convert ChatMessage items to list of dicts
    history_dicts = [{"role": msg.role, "content": msg.content} for msg in request.history]
    
    def event_generator():
        for chunk in gemini_client.stream_chat(history_dicts, request.message):
            # Send plain text chunk
            yield chunk

    return StreamingResponse(event_generator(), media_type="text/plain")

@app.post("/api/vision")
async def vision_endpoint(
    file: UploadFile = File(...),
    prompt: str = Form("Describe this image in detail.")
):
    """Analyze an uploaded image."""
    contents = await file.read()
    mime_type = file.content_type or "image/jpeg"
    
    # Run analysis
    analysis_result = gemini_client.analyze_image(contents, mime_type, prompt)
    return {"analysis": analysis_result}

@app.post("/api/document")
async def document_endpoint(
    file: UploadFile = File(...),
    prompt: str = Form("Summarize the key points of this document.")
):
    """Analyze uploaded PDF or TXT files."""
    filename = file.filename or ""
    contents = await file.read()
    
    doc_text = ""
    if filename.lower().endswith(".pdf"):
        try:
            pdf_file = io.BytesIO(contents)
            reader = PdfReader(pdf_file)
            text_list = []
            for page in reader.pages:
                text_list.append(page.extract_text() or "")
            doc_text = "\n".join(text_list)
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Failed to read PDF file: {str(e)}")
    elif filename.lower().endswith(".txt") or file.content_type == "text/plain":
        try:
            doc_text = contents.decode("utf-8")
        except UnicodeDecodeError:
            try:
                doc_text = contents.decode("latin-1")
            except Exception:
                raise HTTPException(status_code=400, detail="Failed to decode text file. Ensure UTF-8 or Latin-1 encoding.")
    else:
        raise HTTPException(status_code=400, detail="Unsupported file format. Please upload a .pdf or .txt file.")
    
    if not doc_text.strip():
        raise HTTPException(status_code=400, detail="The document appears to be empty or contains unreadable text.")

    analysis_result = gemini_client.analyze_document(doc_text, prompt)
    return {"analysis": analysis_result}

@app.get("/api/weather")
async def get_weather(lat: float = 34.0259, lon: float = -118.7798):
    """
    Get current weather for coordinates (default Malibu, CA).
    Uses the free, keyless Open-Meteo API.
    """
    url = f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current_weather=true"
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(url, timeout=5.0)
            if response.status_code == 200:
                data = response.json()
                current = data.get("current_weather", {})
                return {
                    "temperature": current.get("temperature"),
                    "windspeed": current.get("windspeed"),
                    "weathercode": current.get("weathercode"),
                    "time": current.get("time")
                }
            else:
                raise HTTPException(status_code=response.status_code, detail="Failed to fetch weather from provider.")
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Weather service unavailable: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
