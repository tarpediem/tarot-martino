# Proposal: Initial Project Implementation

## Why

This project currently has no implementation - only planning documents and OpenSpec configuration. We need to build the complete full-stack Tarot de Marseille AI application from scratch, including backend services, frontend interface, and Claude AI integration for generating personalized Tarot card readings.

## What Changes

This proposal implements the foundational capabilities needed for the MVP:

### Core Capabilities (New)
1. **Tarot Card Reading** - Deck management, card shuffling, multiple spread types (simple, 3-card, cross, relational)
2. **Claude AI Integration** - Vision API integration for analyzing Tarot card images and generating interpretations
3. **Web API** - RESTful HTTP API for creating readings and retrieving card descriptions

### Project Structure
- Backend: Node.js + Express.js with service layer architecture
- Frontend: React.js with Tailwind CSS
- Package management and dependency setup
- Environment configuration
- Development tooling

### Implementation Phases
1. Backend implementation (services, controllers, routes, server setup)
2. Frontend implementation (components, hooks, pages)
3. Configuration and documentation

## Impact

**Affected specs:** Creates 3 new capability specs
- `tarot-card-reading` - Card deck and spread management
- `claude-ai-integration` - AI-powered interpretation generation
- `web-api` - HTTP endpoints for client interaction

**Affected code:** Creates complete project structure
- `backend/` - Complete Node.js backend application
- `frontend/` - Complete React frontend application
- Root configuration files (package.json files, .env.example, README.md)

**Breaking changes:** None (greenfield)

**Dependencies added:**
- Backend: `@anthropic-ai/sdk`, `express`, `cors`, `dotenv`
- Frontend: `react`, `react-dom`, `axios`, `tailwindcss`, `framer-motion`

**External services:**
- Anthropic Claude API (requires API key)
