# Design: Add OpenRouter as AI Provider

## Context

The application currently uses Anthropic's Claude API directly for vision-based Tarot card analysis. We want to add OpenRouter as an alternative provider to enable:
- Access to multiple vision-capable models (Claude, GPT-4V, Gemini, etc.)
- Cost optimization through model selection
- Flexibility for testing and comparison

**Constraints:**
- Must maintain backward compatibility with existing Anthropic setup
- Both providers must support vision API for base64 image analysis
- Keep the same interface so controllers don't need major changes
- OpenRouter uses OpenAI-compatible API format

## Goals / Non-Goals

**Goals:**
- Add OpenRouter as a configurable alternative to direct Anthropic API
- Maintain identical service interface for both providers
- Allow runtime provider selection via environment variable
- Support multiple model options through OpenRouter

**Non-Goals:**
- Supporting multiple providers simultaneously in one request
- Auto-fallback between providers (can be added later)
- Provider-specific features beyond vision interpretation
- Cost tracking or optimization logic

## Decisions

### 1. Provider Selection via Factory Pattern

**Decision:** Use a factory pattern to select the appropriate AI service at runtime.

**Implementation:**
```javascript
// aiService.js
import claudeService from './claudeService.js';
import openrouterService from './openrouterService.js';

const provider = process.env.AI_PROVIDER || 'anthropic';

const services = {
  anthropic: claudeService,
  openrouter: openrouterService
};

export default services[provider];
```

**Rationale:**
- Simple selection logic based on environment variable
- Controllers import `aiService` instead of specific provider
- Easy to add more providers in the future
- No runtime overhead

**Alternatives considered:**
- Strategy pattern with class: Unnecessary complexity for simple selection
- Dynamic import: Adds async complexity to initialization

### 2. OpenRouter API Integration

**Decision:** Use the official OpenAI SDK to communicate with OpenRouter, as OpenRouter implements OpenAI-compatible API.

**Configuration:**
```javascript
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: 'https://openrouter.ai/api/v1'
});
```

**Rationale:**
- OpenRouter is designed to be OpenAI-compatible
- Reuse well-maintained OpenAI SDK instead of raw HTTP
- Vision API format matches OpenAI's format
- Official SDK handles auth, retries, errors

**Alternatives considered:**
- Direct HTTP calls with fetch/axios: More code to maintain
- OpenRouter-specific SDK: Doesn't exist, OpenAI compatibility is intentional

### 3. Image Format Conversion

**Decision:** Convert from Anthropic format (base64 with source object) to OpenAI format (base64 URL data URI).

**Anthropic format:**
```javascript
{
  type: "image",
  source: {
    type: "base64",
    media_type: "image/jpeg",
    data: "base64string..."
  }
}
```

**OpenAI/OpenRouter format:**
```javascript
{
  type: "image_url",
  image_url: {
    url: "data:image/jpeg;base64,base64string..."
  }
}
```

**Rationale:**
- Both support base64 images (no re-encoding needed)
- Conversion is simple string manipulation
- Keep base64 data in memory (no need to upload to URL)

### 4. Model Selection

**Decision:** Add `AI_MODEL` environment variable with sensible defaults per provider.

**Defaults:**
- Anthropic: `claude-sonnet-4-20250514` (current)
- OpenRouter: `anthropic/claude-3.5-sonnet` (latest stable via OpenRouter)

**Configuration:**
```env
AI_PROVIDER=openrouter
OPENROUTER_API_KEY=sk-or-...
AI_MODEL=anthropic/claude-3.5-sonnet
```

**Rationale:**
- Flexibility to choose model per deployment
- OpenRouter supports many vision models:
  - `anthropic/claude-3.5-sonnet`
  - `openai/gpt-4-turbo`
  - `google/gemini-pro-vision`
- Default to Claude for consistency

**Alternatives considered:**
- Hardcode model per provider: Less flexible
- Auto-select cheapest model: Risky quality variance

### 5. Error Handling

**Decision:** Keep provider-specific error handling in each service, expose generic errors to controller.

**Implementation:**
```javascript
try {
  // Provider-specific API call
} catch (error) {
  console.error('Erreur OpenRouter:', error);
  throw new Error(`AI Provider Error: ${error.message}`);
}
```

**Rationale:**
- Controllers don't need to know about provider specifics
- Each service can log provider-specific debug info
- Consistent error interface for frontend

### 6. Backward Compatibility

**Decision:** Default to Anthropic provider if `AI_PROVIDER` not set.

**Behavior:**
- No env var → Uses Anthropic (existing behavior)
- `AI_PROVIDER=anthropic` → Uses Anthropic
- `AI_PROVIDER=openrouter` → Uses OpenRouter

**Rationale:**
- Existing deployments continue working without changes
- Explicit opt-in to new provider
- Clear migration path

## Risks / Trade-offs

### Risk: OpenRouter API Differences

**Issue:** OpenRouter may have subtle differences from direct OpenAI API

**Mitigation:**
- Test thoroughly with actual OpenRouter account
- Document any quirks or limitations
- Keep Anthropic as default/recommended option

### Risk: Additional Dependency

**Issue:** Adding OpenAI SDK increases bundle size

**Impact:**
- ~100KB additional dependency
- Acceptable for backend service
- Only loaded when OpenRouter selected (tree-shaking)

### Trade-off: Two Code Paths

**Current:** Two separate service files with duplicated logic

**Impact:**
- More code to maintain
- But: Clear separation of concerns
- Each service can optimize for its API

**Future:** Could extract shared prompt logic if it becomes problematic

### Risk: Model Availability

**Issue:** OpenRouter model availability may change

**Mitigation:**
- Document recommended models
- Handle model errors gracefully
- Fall back to default Claude model on OpenRouter

## Environment Variables Reference

```env
# AI Provider Selection
AI_PROVIDER=anthropic          # or: openrouter
AI_MODEL=claude-sonnet-4-20250514  # Provider-specific model name

# Anthropic Direct (when AI_PROVIDER=anthropic)
ANTHROPIC_API_KEY=sk-ant-...

# OpenRouter (when AI_PROVIDER=openrouter)
OPENROUTER_API_KEY=sk-or-...

# Examples for OpenRouter models:
# AI_MODEL=anthropic/claude-3.5-sonnet    # Claude via OpenRouter
# AI_MODEL=openai/gpt-4-turbo             # GPT-4 Vision
# AI_MODEL=google/gemini-pro-vision       # Gemini Pro Vision
```

## Testing Strategy

1. **Unit tests** for format conversion (Anthropic → OpenAI image format)
2. **Integration tests** with both providers (requires API keys)
3. **Manual tests** comparing output quality across models
4. **Error scenario tests** (invalid key, model not found, rate limits)

## Migration Plan

For existing deployments:

**No migration needed!** - Default behavior unchanged.

**To migrate to OpenRouter:**
1. Obtain OpenRouter API key from https://openrouter.ai/
2. Add to backend `.env`:
   ```env
   AI_PROVIDER=openrouter
   OPENROUTER_API_KEY=sk-or-your-key
   AI_MODEL=anthropic/claude-3.5-sonnet
   ```
3. Restart backend server
4. Test a reading to verify it works

**To switch back:**
- Change `AI_PROVIDER=anthropic` and restart

## Cost Comparison

**Direct Anthropic** (Claude Sonnet 4):
- Input: $3 per million tokens
- Output: $15 per million tokens
- Typical 5-card reading: ~$0.03-0.06

**OpenRouter** (prices vary by model):
- Claude 3.5 Sonnet: Similar to direct (~$3/$15)
- GPT-4 Vision: Higher (~$10/$30)
- Gemini Pro Vision: Lower (~$0.50/$1.50)

**Benefit:** Can choose cheaper models for testing, premium models for production.

## Open Questions

1. **Should we support model fallback?**
   - If primary model fails, try alternative
   - **Decision deferred** - Keep simple for MVP

2. **Should we add model selection in frontend?**
   - Let users choose their AI model
   - **Decision deferred** - Backend config only for now

3. **Should we track usage/costs?**
   - Log tokens used per request
   - **Decision deferred** - Monitor via provider dashboards for now
