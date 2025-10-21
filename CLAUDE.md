# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

<!-- OPENSPEC:START -->
# OpenSpec Instructions

These instructions are for AI assistants working in this project.

Always open `@/openspec/AGENTS.md` when the request:
- Mentions planning or proposals (words like proposal, spec, change, plan)
- Introduces new capabilities, breaking changes, architecture shifts, or big performance/security work
- Sounds ambiguous and you need the authoritative spec before coding

Use `@/openspec/AGENTS.md` to learn:
- How to create and apply change proposals
- Spec format and conventions
- Project structure and guidelines

Keep this managed block so 'openspec update' can refresh the instructions.

<!-- OPENSPEC:END -->

## Project Overview

**Tarot de Marseille AI Application** - An interactive web application that generates personalized Tarot card readings using Claude AI's vision capabilities.

This is a **greenfield project** currently in the planning phase. The comprehensive development plan has been created (see the `/init` command output), but **no code has been implemented yet**.

## Architecture (Planned)

### Tech Stack
- **Frontend**: React.js with Tailwind CSS and Framer Motion
- **Backend**: Node.js + Express.js
- **AI Integration**: Anthropic Claude API with vision for card image analysis
- **Database**: PostgreSQL or MongoDB (to be decided)
- **Authentication**: JWT (planned)

### Key Components (Not Yet Implemented)
The planned architecture consists of:
- Backend services for Claude API integration and tarot logic
- Frontend components for card display, spread selection, and interpretation panels
- Image processing system for converting Tarot card images to base64 for Claude vision API
- Database models for storing readings and user data

## Development Workflow

### OpenSpec-Driven Development

This project uses **OpenSpec** for spec-driven development. Before implementing features:

1. **Check existing specs**: Run `openspec list --specs` to see what's already defined
2. **Create proposals**: For new features or significant changes, use `/openspec:proposal`
3. **Implement changes**: After approval, use `/openspec:apply` to implement
4. **Archive completed work**: Use `/openspec:archive` after deployment

### Slash Commands Available
- `/openspec:proposal` - Create a new change proposal with proper spec deltas
- `/openspec:apply` - Implement an approved OpenSpec change
- `/openspec:archive` - Archive a deployed change and update specs

## Project Status

**IMPORTANT**: This codebase currently contains:
- ✅ OpenSpec configuration and workflow setup
- ✅ Comprehensive development plan (see `/init` command args)
- ❌ No backend implementation yet
- ❌ No frontend implementation yet
- ❌ No package.json or dependencies installed
- ❌ No test suite
- ❌ No database schema

When beginning implementation, **create an OpenSpec proposal first** for the initial project structure and setup.

## Key Architectural Decisions (From Planning Document)

### Claude AI Integration Pattern
The application uses Claude's vision API to analyze Tarot card images:
- Images are converted to base64 format
- Multiple card images are sent with contextual prompts
- Claude analyzes symbolism and provides personalized interpretations
- Model: `claude-sonnet-4-20250514`

### Tarot Card System
- Full 78-card Tarot de Marseille deck (22 major + 56 minor arcana)
- Multiple spread types: simple, 3-card, cross, relational
- Position-based interpretations (e.g., past/present/future)

### Backend Service Architecture
When implemented, the backend will use a service layer pattern:
- `claudeService.js` - Handles all Claude API interactions
- `tarotService.js` - Card deck management and spread logic
- `tarotController.js` - HTTP request handlers

## Environment Variables (Future)

When implementing, the backend will require:
```
ANTHROPIC_API_KEY=<your-key>
PORT=3001
DATABASE_URL=<connection-string>
JWT_SECRET=<random-secret>
NODE_ENV=development
```

## Important Notes

### Image Requirements
The application requires 78 Tarot de Marseille card images:
- Format: JPEG or PNG
- Resolution: 600x1000 pixels minimum
- Size: <200KB per image (optimized)
- Naming: kebab-case (e.g., `le-mat.jpg`, `as-de-coupes.jpg`)
- Location: `public/images/cartes/` (when created)

### API Cost Considerations
- Claude API usage should be monitored via Anthropic dashboard
- Consider implementing caching for card descriptions
- Rate limiting should be implemented to control costs

### Legal and Ethical Guidelines
- Add disclaimers that readings are for entertainment
- Don't promise exact predictions
- Respect user privacy
- Clearly state AI-generated content

## Getting Started (When Ready to Implement)

1. **Create first OpenSpec proposal** for project initialization:
   ```bash
   /openspec:proposal
   ```
   Include: package.json setup, folder structure, environment configuration

2. **Install dependencies** (after proposal approval):
   - Backend: `@anthropic-ai/sdk`, `express`, `cors`, `dotenv`
   - Frontend: `react`, `tailwindcss`, `framer-motion`, `axios`

3. **Obtain Anthropic API key** from https://console.anthropic.com/

4. **Prepare Tarot card images** - 78 cards in correct format

5. **Follow the detailed implementation plan** in the initial command args
