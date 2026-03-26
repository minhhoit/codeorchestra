from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime
import os

from .services.claude_service import ClaudeService
from .models.schemas import (
    PromptRequest,
    PromptResponse,
    AnalysisRequest,
    AnalysisResponse,
    CodeReviewRequest,
    CodeReviewResponse,
)
from .agents.chat_agent import ChatAgent
from .agents.analysis_agent import AnalysisAgent
from .agents.code_review_agent import CodeReviewAgent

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

# Initialize services and agents
claude_service = ClaudeService(api_key=os.getenv("ANTHROPIC_API_KEY", ""))
chat_agent = ChatAgent(claude_service)
analysis_agent = AnalysisAgent(claude_service)
code_review_agent = CodeReviewAgent(claude_service)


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
        response = await chat_agent.chat(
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
        result = await analysis_agent.analyze(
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


@app.post("/api/code-review", response_model=CodeReviewResponse)
async def code_review(request: CodeReviewRequest):
    """
    Review code using Claude AI
    """
    try:
        result = await code_review_agent.review(
            code=request.code, language=request.language
        )
        return CodeReviewResponse(
            review=result,
            language=request.language,
            timestamp=datetime.now().isoformat(),
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
