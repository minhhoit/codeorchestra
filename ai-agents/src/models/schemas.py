from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class PromptRequest(BaseModel):
    prompt: str = Field(..., description="The prompt to send to Claude")
    max_tokens: Optional[int] = Field(1024, description="Maximum tokens in response")
    temperature: Optional[float] = Field(
        1.0, ge=0.0, le=2.0, description="Temperature for response generation"
    )


class PromptResponse(BaseModel):
    response: str
    model: str
    timestamp: str


class AnalysisRequest(BaseModel):
    text: str = Field(..., description="Text to analyze")
    analysis_type: str = Field(
        ..., description="Type of analysis: sentiment, summary, key_points"
    )


class AnalysisResponse(BaseModel):
    result: str
    analysis_type: str
    timestamp: str


class CodeReviewRequest(BaseModel):
    code: str = Field(..., description="Code to review")
    language: str = Field(..., description="Programming language of the code")


class CodeReviewResponse(BaseModel):
    review: str
    language: str
    timestamp: str
