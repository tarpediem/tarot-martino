# Design: Initial Project Implementation

## Context

Building a complete full-stack Tarot de Marseille application from scratch. The application must integrate Claude's vision API to analyze Tarot card images and generate personalized readings. This is a greenfield implementation with no existing code.

**Constraints:**
- Images must be sent as base64 to Claude API
- Must support multiple spread types with different card counts
- French card naming conventions
- Cost-effective Claude API usage
- Simple deployment (Vercel/Netlify frontend, Railway/Render backend)

**Stakeholders:** Solo developer project, future users seeking Tarot readings

## Goals / Non-Goals

**Goals:**
- Create working MVP with core reading functionality
- Clean separation between frontend and backend
- Modular service layer for easy testing and maintenance
- Support all 4 spread types from planning document
- Proper error handling and validation

**Non-Goals:**
- User authentication (future phase)
- Database integration (future phase)
- Reading history/persistence (future phase)
- Mobile app (future phase)
- Advanced animations (start simple)

## Decisions

### 1. Monorepo Structure
**Decision:** Use simple monorepo with `backend/` and `frontend/` folders at root level.

**Rationale:**
- Single repository simplifies initial development
- Clear separation of concerns
- Each has its own package.json and dependencies
- Easy to split later if needed

**Alternatives considered:**
- Separate repositories: Overkill for solo project, complicates development
- Nested structure (apps/backend, apps/frontend): Unnecessary complexity for 2 apps

### 2. Backend Architecture - Service Layer Pattern
**Decision:** Use three-layer architecture: Routes → Controllers → Services

**Structure:**
```
backend/src/
├── server.js          # Express app setup
├── routes/            # Route definitions
│   └── tarot.js
├── controllers/       # Request/response handling
│   └── tarotController.js
├── services/          # Business logic
│   ├── claudeService.js
│   └── tarotService.js
├── models/            # (empty for now, future DB models)
└── middleware/        # (empty for now, future auth)
```

**Rationale:**
- Clear separation of concerns
- Services are independently testable
- Controllers handle HTTP concerns (validation, status codes)
- Services contain pure business logic
- Easy to add database layer later

**Alternatives considered:**
- Single-file Express app: Not scalable, hard to test
- MVC pattern: Overkill without database/views

### 3. Image Handling Strategy
**Decision:** Store images locally in `backend/public/images/cartes/`, load synchronously on-demand, convert to base64 per request.

**Rationale:**
- Simplest implementation for MVP
- No external dependencies (CDN, cloud storage)
- Images are static assets
- Base64 conversion is fast enough for 1-5 cards per reading

**Trade-offs:**
- ❌ Repeated base64 conversion (could cache later)
- ✅ Simple deployment
- ✅ No external service costs

**Future optimization:** Add in-memory cache for base64 strings if performance becomes issue.

**Alternatives considered:**
- Pre-convert all images to base64: Wastes memory, increases startup time
- CDN: Adds complexity and cost for MVP
- Send URLs to Claude: Claude API requires base64 or direct URLs (we'd need public hosting)

### 4. Frontend Architecture - Component-Based with Custom Hook
**Decision:** Use custom hook (`useTarotReading`) for API interaction, controlled components for UI.

**Structure:**
```
frontend/src/
├── App.jsx            # Root component, routing
├── hooks/
│   └── useTarotReading.js  # API calls, state management
├── components/
│   └── SpreadSelector.jsx  # Reusable spread picker
├── pages/
│   └── Reading.jsx    # Main reading page
└── utils/             # (future: card data, constants)
```

**Rationale:**
- Separation of concerns (data fetching vs. UI)
- Custom hook is reusable and testable
- Simple state management (useState) sufficient for MVP
- No global state needed (single page flow)

**Alternatives considered:**
- Redux/Context: Overkill for simple request/response flow
- Direct axios calls in components: Harder to test and reuse

### 5. Card Deck Representation
**Decision:** Hardcode 78-card deck as JavaScript array of objects in `tarotService.js`.

**Format:**
```javascript
{
  id: 0,
  name: "Le Mat",
  fileName: "le-mat.jpg"
}
```

**Rationale:**
- Simple, no database needed
- Fast lookups and shuffling
- Easy to maintain
- Cards are static data

**Alternatives considered:**
- JSON file: Extra I/O, same data
- Database: Overkill for static list

### 6. API Design - RESTful Endpoints
**Decision:**
```
POST /api/tarot/reading        # Create new reading
GET  /api/tarot/card/:cardId   # Get single card description
```

**Request/Response:**
```javascript
// POST /api/tarot/reading
Request: {
  question: string,
  spreadType: "tirage-simple" | "tirage-trois-cartes" | "tirage-croix" | "tirage-relationnel"
}

Response: {
  readingId: string,
  question: string,
  spreadType: string,
  cards: Array<{id, name, position: {position, meaning}, fileName}>,
  interpretation: string,
  createdAt: Date
}
```

**Rationale:**
- RESTful conventions
- Single endpoint per action (simple)
- Response includes everything frontend needs
- No session management needed

**Alternatives considered:**
- GraphQL: Too complex for 2 endpoints
- Separate endpoints for card draw + interpretation: Extra round trip

### 7. Error Handling Strategy
**Decision:** Use try-catch in controllers, return structured error responses.

**Format:**
```javascript
{
  error: "Human-readable message",
  details: "Technical details" // optional
}
```

**Rationale:**
- Consistent error format
- Frontend can display user-friendly messages
- Server logs technical details

### 8. Environment Configuration
**Decision:** Use `.env` file with `dotenv` package for backend, environment variables for frontend.

**Backend (.env):**
```
ANTHROPIC_API_KEY=sk-...
PORT=3001
```

**Frontend:**
```
REACT_APP_API_URL=http://localhost:3001/api
```

**Rationale:**
- Standard Node.js practice
- Keep secrets out of code
- Easy to configure per environment

## Risks / Trade-offs

### Risk: Claude API Costs
**Mitigation:**
- Document API usage in README
- Keep max_tokens at 2000 (reasonable limit)
- Future: Add caching for common questions

### Risk: Missing Card Images
**Mitigation:**
- Clear documentation on image requirements
- Graceful error handling if image file not found
- Example: Return helpful error message with missing filename

### Risk: Large Response Payloads
**Issue:** Sending 5 cards as base64 = ~500KB+ per request

**Mitigation:**
- Only send images to Claude API (backend-to-Claude)
- Return image filenames to frontend (not base64)
- Frontend loads images from static assets
- Acceptable for MVP, optimize if needed

### Trade-off: No Caching
**Current:** Every reading makes fresh Claude API call

**Impact:**
- Higher API costs
- Slower responses
- But: Each reading is unique (different question)

**Future:** Cache card descriptions (not full readings)

### Trade-off: No Authentication
**Current:** Anyone can use API

**Impact:**
- No rate limiting per user
- Can't save user history
- Open to abuse

**Future:** Add JWT authentication in Phase 2

## Migration Plan

N/A - Greenfield implementation, no migration needed.

**Deployment steps:**
1. Set environment variables on hosting platform
2. Build frontend: `npm run build`
3. Deploy frontend to Vercel/Netlify
4. Deploy backend to Railway/Render
5. Update frontend `REACT_APP_API_URL` to production backend URL

## Open Questions

1. **Which database?** PostgreSQL vs MongoDB
   - **Decision deferred** to Phase 2 (user persistence)
   - Recommendation: PostgreSQL (structured data, relational readings/users)

2. **Image source?** Where to get 78 Tarot de Marseille images?
   - Need public domain or licensed images
   - Resolution: 600x1000px minimum
   - **Action:** Document image requirements, user must provide

3. **Hosting budget?** Free tier sufficient?
   - Vercel/Netlify frontend: Free tier OK
   - Railway/Render backend: Free tier OK for testing
   - Claude API: Pay-per-use, monitor costs
   - **Action:** Document cost expectations in README
