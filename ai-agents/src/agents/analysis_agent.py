from ..services.claude_service import ClaudeService


class AnalysisAgent:
    """Agent for text analysis tasks using Claude AI."""

    def __init__(self, claude_service: ClaudeService) -> None:
        self.claude_service = claude_service

    async def analyze(self, text: str, analysis_type: str) -> str:
        """Analyze text based on the specified analysis type."""
        return await self.claude_service.analyze_text(
            text=text,
            analysis_type=analysis_type,
        )
