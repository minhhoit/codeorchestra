from ..services.claude_service import ClaudeService


class ChatAgent:
    """Agent for handling chat interactions with Claude AI."""

    def __init__(self, claude_service: ClaudeService) -> None:
        self.claude_service = claude_service

    async def chat(
        self,
        prompt: str,
        max_tokens: int = 1024,
        temperature: float = 1.0,
    ) -> str:
        """Send a chat prompt to Claude and return the response."""
        return await self.claude_service.chat(
            prompt=prompt,
            max_tokens=max_tokens,
            temperature=temperature,
        )
