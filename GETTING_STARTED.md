# Getting Started - Tarot de Marseille AI

## Quick Start Guide

This guide will help you get the application running in just a few steps.

## Prerequisites Checklist

- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] Anthropic API key (get from https://console.anthropic.com/)
- [ ] 78 Tarot de Marseille card images (see IMAGES.md)

## Step-by-Step Setup

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Configure Environment Variables

**Backend:**
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

**Option A: Use Anthropic directly (default)**
```env
AI_PROVIDER=anthropic
ANTHROPIC_API_KEY=sk-ant-your-key-here
PORT=3001
NODE_ENV=development
```

**Option B: Use OpenRouter (multi-model access)**
```env
AI_PROVIDER=openrouter
OPENROUTER_API_KEY=sk-or-your-key-here
AI_MODEL=anthropic/claude-3.5-sonnet
PORT=3001
NODE_ENV=development
```

Choose one option based on your needs. See README.md "Providers AI" section for details.

**Frontend:**
```bash
cd frontend
cp .env.example .env
```

The default values should work:
```env
REACT_APP_API_URL=http://localhost:3001/api
```

### 3. Add Tarot Card Images

Place all 78 card images in:
```
backend/public/images/cartes/
```

See `IMAGES.md` for the complete list of required files.

**Quick check:**
```bash
ls backend/public/images/cartes/*.jpg | wc -l
# Should output: 78
```

### 4. Start the Application

Open **two terminal windows**:

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

You should see: `Serveur démarré sur le port 3001`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

Browser should automatically open to http://localhost:3000

### 5. Test the Application

1. Enter a question (e.g., "Quelle direction dois-je prendre ?")
2. Select a spread type (e.g., "Tirage à 3 Cartes")
3. Click "Consulter le Tarot"
4. Wait for Claude to generate the interpretation

## Troubleshooting

### Backend won't start

**Error: Cannot find module '@anthropic-ai/sdk'**
```bash
cd backend
npm install
```

**Error: ANTHROPIC_API_KEY not set**
- Check that `backend/.env` exists
- Verify the API key is correct
- Restart the backend server

### Frontend won't start

**Error: Cannot find module 'react'**
```bash
cd frontend
npm install
```

**Port 3000 already in use**
```bash
# Frontend will ask if you want to use port 3001 instead
# Press 'y' to continue
```

### "Image non trouvée" error

- Verify all 78 images are in `backend/public/images/cartes/`
- Check file names match exactly (lowercase, kebab-case)
- Run the verification script from IMAGES.md

### CORS errors in browser console

- Make sure backend is running on port 3001
- Check that `REACT_APP_API_URL` in frontend `.env` is correct
- Restart both frontend and backend

### Claude API errors

**401 Unauthorized:**
- API key is invalid or expired
- Check your key at https://console.anthropic.com/

**429 Rate Limit:**
- Too many requests
- Wait a minute and try again
- Check your account usage limits

**500 Server Error:**
- Images may be too large (>5MB after base64)
- Check backend console for detailed error message

## Development Mode

For auto-reload during development:

**Backend (with nodemon):**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
cd frontend
npm start
```

## Testing the API Directly

### Health Check
```bash
curl http://localhost:3001/health
# Response: {"status":"ok"}
```

### Create a Reading
```bash
curl -X POST http://localhost:3001/api/tarot/reading \
  -H "Content-Type: application/json" \
  -d '{
    "question": "Test question?",
    "spreadType": "tirage-simple"
  }'
```

### Get Card Description
```bash
curl http://localhost:3001/api/tarot/card/0
# Returns description of "Le Mat" (card ID 0)
```

## Next Steps

Once everything is working:

1. **Customize the UI** - Edit `frontend/src/pages/Reading.jsx`
2. **Adjust prompts** - Modify `backend/src/services/claudeService.js`
3. **Add more spread types** - Update `backend/src/services/tarotService.js`
4. **Deploy to production** - See README.md deployment section

## API Cost Monitoring

Check your usage at: https://console.anthropic.com/

**Estimated costs per reading:**
- Simple (1 card): ~$0.01-0.02
- 3-card spread: ~$0.02-0.04
- 5-card spread: ~$0.03-0.06

Set up billing alerts in the Anthropic console to avoid surprises!

## Project Structure

```
tarot-martino/
├── backend/
│   ├── src/
│   │   ├── controllers/     # HTTP request handlers
│   │   ├── services/        # Business logic
│   │   ├── routes/          # API routes
│   │   └── server.js        # Express app
│   ├── public/images/cartes/  # Card images (78 files)
│   ├── package.json
│   └── .env                 # Your config (git-ignored)
│
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom hooks
│   │   └── App.jsx          # Root component
│   ├── public/
│   ├── package.json
│   └── .env                 # Your config (git-ignored)
│
├── README.md                # Full documentation
├── IMAGES.md                # Image requirements
└── GETTING_STARTED.md       # This file!
```

## Getting Help

- **Claude API docs**: https://docs.anthropic.com/
- **React docs**: https://react.dev/
- **Express docs**: https://expressjs.com/
- **Tailwind CSS**: https://tailwindcss.com/docs

## Important Reminders

⚠️ **Never commit your `.env` files to git!**

⚠️ **This app is for entertainment only** - add appropriate disclaimers before public deployment

⚠️ **Monitor your API usage** - Claude API is pay-per-use

✅ **Have fun building!** This is a creative project - customize it to your vision!
