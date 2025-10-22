from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime
import os
from typing import Optional

from .services.claude_service import ClaudeService

app = FastAPI(
    title="CodeOrchestra AI Agents",
    description="AI-powered agents using Claude API",
    version="1.0.0",
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Claude service
claude_service = ClaudeService(api_key=os.getenv("ANTHROPIC_API_KEY", ""))


class PromptRequest(BaseModel):
    prompt: str
    max_tokens: Optional[int] = 1024
    temperature: Optional[float] = 1.0


class PromptResponse(BaseModel):
    response: str
    model: str
    timestamp: str


class AnalysisRequest(BaseModel):
    text: str
    analysis_type: str


class AnalysisResponse(BaseModel):
    result: str
    analysis_type: str
    timestamp: str


@app.get("/")
async def root():
    return {
        "service": "CodeOrchestra AI Agents",
        "version": "1.0.0",
        "status": "running",
        "timestamp": datetime.now().isoformat(),
    }


@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "ai-agents",
        "timestamp": datetime.now().isoformat(),
        "claude_configured": bool(os.getenv("ANTHROPIC_API_KEY")),
    }


@app.post("/api/chat", response_model=PromptResponse)
async def chat(request: PromptRequest):
    """
    Send a prompt to Claude and get a response
    """
    try:
        response = await claude_service.chat(
            prompt=request.prompt,
            max_tokens=request.max_tokens,
            temperature=request.temperature,
        )
        return PromptResponse(
            response=response,
            model="claude-3-opus-20240229",
            timestamp=datetime.now().isoformat(),
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/analyze", response_model=AnalysisResponse)
async def analyze(request: AnalysisRequest):
    """
    Analyze text using Claude AI
    """
    try:
        result = await claude_service.analyze_text(
            text=request.text,
            analysis_type=request.analysis_type,
        )
        return AnalysisResponse(
            result=result,
            analysis_type=request.analysis_type,
            timestamp=datetime.now().isoformat(),
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/code-review")
async def code_review(code: str, language: str):
    """
    Review code using Claude AI
    """
    try:
        result = await claude_service.review_code(code=code, language=language)
        return {
            "review": result,
            "language": language,
            "timestamp": datetime.now().isoformat(),
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    
    uvicorn.run(app, host="0.0.0.0", port=8000)
