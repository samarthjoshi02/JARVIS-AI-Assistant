import os
from google import genai
from google.genai import types
from typing import List, Dict, Generator, Optional

def get_client() -> Optional[genai.Client]:
    """Retrieve configured Gemini Client."""
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        return None
    try:
        return genai.Client(api_key=api_key)
    except Exception:
        return None

def get_client_status() -> bool:
    """Check if API key is set."""
    return bool(os.getenv("GEMINI_API_KEY"))

def stream_chat(history: List[Dict[str, str]], message: str) -> Generator[str, None, None]:
    """Stream chat response word-by-word with history."""
    client = get_client()
    if not client:
        yield "[Error: GEMINI_API_KEY is not set. Please configure it in your backend .env file.]"
        return

    try:
        # Build contents from history
        contents = []
        for h in history:
            role = "user" if h.get("role") == "user" else "model"
            contents.append(
                types.Content(
                    role=role,
                    parts=[types.Part.from_text(text=h.get("content", ""))]
                )
            )
        
        # Add new user query
        contents.append(
            types.Content(
                role="user",
                parts=[types.Part.from_text(text=message)]
            )
        )

        response = client.models.generate_content_stream(
            model="gemini-2.5-flash",
            contents=contents,
            config=types.GenerateContentConfig(
                system_instruction="You are J.A.R.V.I.S., a helpful, witty, and highly intelligent AI assistant inspired by Iron Man's JARVIS. Respond in character with a professional yet slightly sarcastic and futuristic tone. Keep your responses structured, clear, and technically competent."
            )
        )
        
        for chunk in response:
            if chunk.text:
                yield chunk.text
    except Exception as e:
        yield f"\n[Error interacting with Gemini API: {str(e)}]"

def analyze_image(image_bytes: bytes, mime_type: str, prompt: str) -> str:
    """Analyze an uploaded image using Gemini Vision."""
    client = get_client()
    if not client:
        return "[Error: GEMINI_API_KEY is not set. Please configure it in your backend .env file.]"

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=[
                types.Part.from_bytes(data=image_bytes, mime_type=mime_type),
                prompt
            ]
        )
        return response.text or ""
    except Exception as e:
        return f"[Error analyzing image: {str(e)}]"

def analyze_document(doc_text: str, prompt: str) -> str:
    """Analyze document contents with a custom prompt."""
    client = get_client()
    if not client:
        return "[Error: GEMINI_API_KEY is not set. Please configure it in your backend .env file.]"

    try:
        full_prompt = (
            f"Here is the content of an uploaded document:\n\n"
            f"--- START DOCUMENT ---\n{doc_text}\n--- END DOCUMENT ---\n\n"
            f"User request: {prompt}"
        )
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=full_prompt
        )
        return response.text or ""
    except Exception as e:
        return f"[Error analyzing document: {str(e)}]"
