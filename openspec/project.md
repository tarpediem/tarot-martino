# Project Context

## Purpose

Interactive web application that generates personalized Tarot de Marseille readings using Claude AI's vision capabilities. Users can ask questions, select different spread types (simple, 3-card, cross, relational), and receive AI-generated interpretations based on visual analysis of the actual Tarot card images.

**Goals:**
- Provide authentic Tarot de Marseille experience with AI-powered interpretations
- Leverage Claude's vision API to analyze card symbolism directly from images
- Create an intuitive, aesthetically pleasing user experience
- Maintain ethical standards (entertainment purposes, appropriate disclaimers)

## Tech Stack

### Frontend
- React.js (or Next.js) - UI framework
- Tailwind CSS - Styling
- Framer Motion - Card animations
- Axios - HTTP client

### Backend
- Node.js - Runtime
- Express.js - Web framework
- ES Modules (`"type": "module"`) - Module system

### AI Integration
- Anthropic Claude API (via `@anthropic-ai/sdk`)
- Model: `claude-sonnet-4-20250514`
- Vision API for card image analysis

### Database (To Be Decided)
- PostgreSQL or MongoDB
- Will store: readings, user data, consultation history

### Authentication
- JWT tokens (planned for future phases)

### Deployment (Planned)
- Frontend: Vercel or Netlify
- Backend: Railway, Render, or AWS
- Images: CDN (Cloudflare or AWS S3)

## Project Conventions

### Code Style
- JavaScript ES6+ with ES modules
- Kebab-case for file names (e.g., `tarot-service.js`, `le-mat.jpg`)
- camelCase for variables and functions
- PascalCase for React components
- Async/await for asynchronous operations
- Destructuring where appropriate

### Architecture Patterns

**Backend - Service Layer Pattern:**
```
controllers/    # HTTP request handlers
services/       # Business logic (claudeService, tarotService)
routes/         # Route definitions
models/         # Database models
middleware/     # Auth, validation, error handling
```

**Service Responsibilities:**
- `claudeService.js` - All Claude API interactions, image-to-base64 conversion
- `tarotService.js` - Deck management, card shuffling, spread logic
- `tarotController.js` - Request validation, response formatting

**Frontend - Component-Based:**
```
components/     # Reusable UI components
pages/          # Route-level components
hooks/          # Custom React hooks (e.g., useTarotReading)
utils/          # Helper functions and constants
```

**Data Flow:**
1. User selects spread type and asks question
2. Frontend calls backend API endpoint
3. Backend draws cards and loads images
4. Images converted to base64
5. Claude API analyzes cards with context
6. Interpretation returned and displayed

### Testing Strategy
- Backend: Jest for unit and integration tests
- Frontend: React Testing Library
- Test coverage for:
  - Claude API integration
  - Card shuffling and drawing logic
  - Spread position mapping
  - Error handling
- Mock Claude API responses for testing

### Git Workflow
- Use OpenSpec workflow for feature development
- Create change proposals before significant work
- Commit messages should be descriptive
- No commits of sensitive data (API keys, .env files)

## Domain Context

### Tarot de Marseille
- Traditional 78-card deck: 22 Major Arcana + 56 Minor Arcana
- Minor Arcana: 4 suits (Bâtons, Coupes, Épées, Deniers) × 14 cards each
- Card positions in spreads carry specific meanings (e.g., past/present/future)

### Spread Types
1. **Tirage Simple** (1 card) - Direct answer
2. **Tirage à 3 Cartes** (3 cards) - Past, Present, Future
3. **Tirage en Croix** (5 cards) - Situation, Obstacles, Assets, Recent Past, Likely Outcome
4. **Tirage Relationnel** (5 cards) - You, Other, Relationship, Obstacles, Potential

### Claude AI Integration
- Images sent as base64-encoded data
- System prompt establishes expert tarot reader persona
- User message includes: question, spread type, card images, position meanings
- Response structured: individual card analysis + synthesis + practical advice

### Card Naming Convention
- French names with articles: "Le Mat", "La Papesse", "L'Empereur"
- File names: lowercase, hyphens (e.g., `le-mat.jpg`, `as-de-coupes.jpg`)
- Arcane XIII traditionally called "L'arcane sans nom"

## Important Constraints

### Technical
- Claude API rate limits must be respected
- Image sizes must be optimized (<200KB per card)
- Base64 conversion increases payload size - monitor performance
- Maximum tokens per API call: 2000 for interpretations

### Cost Management
- Monitor Claude API usage via Anthropic console
- Implement caching for repeated card descriptions
- Consider rate limiting per user/IP
- Alert on high usage thresholds

### Legal & Ethical
- **Required disclaimers**: Readings are for entertainment purposes only
- **No medical/legal/financial advice**: Clearly state limitations
- **Privacy**: Don't store personally identifiable questions without consent
- **Transparency**: Disclose AI-generated content
- **Age appropriate**: Content suitable for general audiences

### Image Requirements
- Must have all 78 Tarot de Marseille card images
- Format: JPEG or PNG
- Resolution: Minimum 600×1000 pixels
- Quality: Clear, well-lit images showing card details
- Copyright: Use public domain or properly licensed images

## External Dependencies

### Anthropic Claude API
- **Purpose**: Generate card interpretations using vision analysis
- **Authentication**: API key via `ANTHROPIC_API_KEY` environment variable
- **Endpoint**: Messages API with image support
- **Rate Limits**: Monitor usage, implement backoff strategies
- **Documentation**: https://docs.anthropic.com/

### Image Storage/CDN (Future)
- **Purpose**: Serve card images efficiently
- **Options**: Cloudflare CDN, AWS S3 + CloudFront
- **Current**: Local storage in `public/images/cartes/`

### Database (To Be Selected)
- **Purpose**: Store readings, user data, history
- **Options**: PostgreSQL (relational) or MongoDB (document)
- **Decision factors**: Query patterns, scalability needs

### Deployment Platforms (Planned)
- **Frontend**: Vercel/Netlify - Static hosting with CDN
- **Backend**: Railway/Render/AWS - Node.js hosting
- **Monitoring**: To be determined (e.g., Sentry for errors)
