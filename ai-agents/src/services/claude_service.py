from typing import Optional
import anthropic
import os


class ClaudeService:
    def __init__(self, api_key: str):
        self.api_key = api_key
        if api_key:
            self.client = anthropic.Anthropic(api_key=api_key)
        else:
            self.client = None

    async def chat(
        self,
        prompt: str,
        max_tokens: int = 1024,
        temperature: float = 1.0,
    ) -> str:
        """
        Send a chat prompt to Claude and return the response
        """
        if not self.client:
            return "Claude API key not configured. Please set ANTHROPIC_API_KEY environment variable."

        try:
            message = self.client.messages.create(
                model="claude-3-opus-20240229",
                max_tokens=max_tokens,
                temperature=temperature,
                messages=[
                    {
                        "role": "user",
                        "content": prompt,
                    }
                ],
            )
            return message.content[0].text
        except Exception as e:
            return f"Error calling Claude API: {str(e)}"

    async def analyze_text(self, text: str, analysis_type: str) -> str:
        """
        Analyze text based on the specified analysis type
        """
        prompts = {
            "sentiment": f"Analyze the sentiment of the following text:\n\n{text}",
            "summary": f"Provide a concise summary of the following text:\n\n{text}",
            "key_points": f"Extract the key points from the following text:\n\n{text}",
        }

        prompt = prompts.get(
            analysis_type,
            f"Analyze the following text:\n\n{text}",
        )

        return await self.chat(prompt=prompt)

    async def review_code(self, code: str, language: str) -> str:
        """
        Review code and provide suggestions
        """
        prompt = f"""Review the following {language} code and provide feedback on:
1. Code quality and best practices
2. Potential bugs or issues
3. Performance improvements
4. Security concerns

Code:
```{language}
{code}
```
"""
        return await self.chat(prompt=prompt, max_tokens=2048)
