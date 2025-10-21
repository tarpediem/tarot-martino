# Proposal: Add OpenRouter as AI Provider

## Why

Currently, the application only supports direct Anthropic Claude API integration. Adding OpenRouter as an alternative AI provider offers several benefits:

1. **Access to multiple models** - OpenRouter provides unified access to Claude, GPT-4 Vision, Gemini, and other vision-capable models
2. **Cost optimization** - Choose different models based on cost/quality tradeoffs
3. **Fallback options** - If one provider has issues, switch to another
4. **Future flexibility** - Easy to test and compare different AI models for Tarot readings

OpenRouter uses an OpenAI-compatible API format, making integration straightforward while maintaining the existing vision capabilities needed for card analysis.

## What Changes

### New Functionality
- Add OpenRouter service as an alternative AI provider
- Support configuration to choose between Anthropic (direct) or OpenRouter
- Maintain identical API interface for both providers
- Allow model selection via environment variable

### Configuration Changes
- Add `AI_PROVIDER` environment variable (anthropic | openrouter)
- Add `OPENROUTER_API_KEY` environment variable
- Add `AI_MODEL` environment variable for model selection
- Update .env.example with new options

### Code Changes
- Create new `openrouterService.js` with same interface as `claudeService.js`
- Create `aiService.js` factory that selects appropriate provider
- Update controller to use the factory service
- Add OpenRouter SDK dependency

## Impact

**Affected specs:** Modifies 1 existing capability spec
- `claude-ai-integration` → Renamed to more generic AI provider integration

**Affected code:**
- `backend/src/services/` - Add new OpenRouter service and factory
- `backend/src/controllers/tarotController.js` - Use factory instead of direct Claude service
- `backend/.env.example` - Add new configuration options
- `backend/package.json` - Add `openai` SDK dependency (OpenRouter compatible)

**Breaking changes:** None
- Existing deployments continue to work with `AI_PROVIDER=anthropic` (default)
- Backward compatible with existing ANTHROPIC_API_KEY configuration

**Dependencies added:**
- `openai` - OpenAI SDK (OpenRouter uses OpenAI-compatible API)

**External services:**
- OpenRouter API (optional, https://openrouter.ai/)
