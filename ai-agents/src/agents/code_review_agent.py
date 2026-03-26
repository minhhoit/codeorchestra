from ..services.claude_service import ClaudeService


class CodeReviewAgent:
    """Agent for code review tasks using Claude AI."""

    def __init__(self, claude_service: ClaudeService) -> None:
        self.claude_service = claude_service

    async def review(self, code: str, language: str) -> str:
        """Review code and provide suggestions."""
        return await self.claude_service.review_code(
            code=code,
            language=language,
        )
