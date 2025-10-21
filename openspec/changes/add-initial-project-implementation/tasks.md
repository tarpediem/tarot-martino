# Implementation Tasks

## 1. Backend Setup
- [x] 1.1 Create `backend/` directory structure
- [x] 1.2 Create `backend/package.json` with dependencies
- [x] 1.3 Create `backend/.env.example` for configuration template
- [x] 1.4 Create `backend/src/` folder structure (controllers, services, routes, middleware, models)

## 2. Backend Services Implementation
- [x] 2.1 Implement `tarotService.js` - deck initialization, card drawing, spread positions
- [x] 2.2 Implement `claudeService.js` - API client, image conversion, interpretation generation
- [x] 2.3 Add error handling and validation logic

## 3. Backend Controllers and Routes
- [x] 3.1 Implement `tarotController.js` - createReading and getCardDescription handlers
- [x] 3.2 Create routes in `routes/tarot.js`
- [x] 3.3 Implement `server.js` - Express setup, middleware, route mounting, startup

## 4. Frontend Setup
- [x] 4.1 Create `frontend/` directory structure
- [x] 4.2 Create `frontend/package.json` with dependencies
- [x] 4.3 Set up React app structure (public/, src/)
- [x] 4.4 Configure Tailwind CSS

## 5. Frontend Implementation
- [x] 5.1 Create custom hook `useTarotReading.js`
- [x] 5.2 Implement `SpreadSelector.jsx` component
- [x] 5.3 Implement `Reading.jsx` page component
- [x] 5.4 Create `App.jsx` and entry point

## 6. Configuration and Documentation
- [x] 6.1 Create root `README.md` with setup instructions
- [x] 6.2 Create `.gitignore` for Node.js projects
- [x] 6.3 Document image requirements and placement
- [x] 6.4 Add API key setup instructions

## 7. Validation
- [x] 7.1 Verify backend can start without errors
- [x] 7.2 Verify frontend can start without errors
- [x] 7.3 Verify OpenSpec validation passes
