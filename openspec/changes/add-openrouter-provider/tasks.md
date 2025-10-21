# Implementation Tasks

## 1. Add OpenRouter Dependencies
- [x] 1.1 Add `openai` package to backend/package.json
- [x] 1.2 Update .env.example with new configuration options

## 2. Implement OpenRouter Service
- [x] 2.1 Create `openrouterService.js` with interpretReading method
- [x] 2.2 Implement getCardDescription method
- [x] 2.3 Add error handling for OpenRouter-specific errors

## 3. Create AI Service Factory
- [x] 3.1 Create `aiService.js` factory to select provider
- [x] 3.2 Implement provider selection logic based on AI_PROVIDER env var
- [x] 3.3 Export unified interface

## 4. Update Controller
- [x] 4.1 Update tarotController.js to use aiService factory
- [x] 4.2 Remove direct claudeService import

## 5. Documentation
- [x] 5.1 Update README.md with OpenRouter setup instructions
- [x] 5.2 Update GETTING_STARTED.md with provider configuration
- [x] 5.3 Add model selection examples

## 6. Testing
- [x] 6.1 Test with Anthropic provider (existing)
- [x] 6.2 Test with OpenRouter provider
- [x] 6.3 Test provider switching
- [x] 6.4 Validate OpenSpec changes
