# Tarot de Marseille - Application IA

Application web interactive de Tarot de Marseille utilisant l'API Claude d'Anthropic pour générer des interprétations personnalisées basées sur l'analyse visuelle des cartes.

## Vue d'ensemble

Cette application permet aux utilisateurs de:
- Poser une question au Tarot
- Choisir parmi 4 types de tirages différents
- Recevoir une interprétation IA personnalisée basée sur l'analyse des images de cartes par Claude
- Consulter l'historique de leurs tirages (fonctionnalité future)

## Architecture

### Stack Technique

**Backend:**
- Node.js + Express.js
- Anthropic Claude API (vision capabilities)
- ES Modules

**Frontend:**
- React.js
- Tailwind CSS
- Axios pour les appels API

## Prérequis

- Node.js 18+ et npm
- Clé API Anthropic (obtenir sur https://console.anthropic.com/)
- 78 images de cartes du Tarot de Marseille (voir section Images)

## Installation

### 1. Cloner le repository

```bash
git clone <repository-url>
cd tarot-martino
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Créer un fichier `.env` basé sur `.env.example`:

```bash
cp .env.example .env
```

Modifier `.env` avec vos valeurs:

**Option 1: Utiliser Anthropic directement (par défaut)**
```env
AI_PROVIDER=anthropic
ANTHROPIC_API_KEY=votre_clé_api_anthropic
PORT=3001
NODE_ENV=development
```

**Option 2: Utiliser OpenRouter (accès multi-modèles)**
```env
AI_PROVIDER=openrouter
OPENROUTER_API_KEY=votre_clé_openrouter
AI_MODEL=anthropic/claude-3.5-sonnet
PORT=3001
NODE_ENV=development
```

Voir la section "Providers AI" ci-dessous pour plus de détails.

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Créer un fichier `.env` basé sur `.env.example`:

```bash
cp .env.example .env
```

Le fichier `.env` devrait contenir:

```env
REACT_APP_API_URL=http://localhost:3001/api
```

### 4. Images de Cartes (IMPORTANT)

Vous devez placer 78 images de cartes du Tarot de Marseille dans:

```
backend/public/images/cartes/
```

**Format requis:**
- Format: JPEG ou PNG
- Résolution minimale: 600x1000 pixels
- Taille: <200KB par image (optimisé)
- Nommage: kebab-case en minuscules

**Liste complète des 78 fichiers requis:**

**Arcanes Majeurs (22 cartes):**
- `le-mat.jpg`
- `le-bateleur.jpg`
- `la-papesse.jpg`
- `l-imperatrice.jpg`
- `l-empereur.jpg`
- `le-pape.jpg`
- `l-amoureux.jpg`
- `le-chariot.jpg`
- `la-justice.jpg`
- `l-hermite.jpg`
- `la-roue-de-fortune.jpg`
- `la-force.jpg`
- `le-pendu.jpg`
- `arcane-xiii.jpg`
- `temperance.jpg`
- `le-diable.jpg`
- `la-maison-dieu.jpg`
- `l-etoile.jpg`
- `la-lune.jpg`
- `le-soleil.jpg`
- `le-jugement.jpg`
- `le-monde.jpg`

**Arcanes Mineurs (56 cartes):**

Pour chaque couleur (batons, coupes, epees, deniers), vous avez besoin de:
- `as-de-[couleur].jpg`
- `2-de-[couleur].jpg`
- `3-de-[couleur].jpg`
- ... jusqu'à `10-de-[couleur].jpg`
- `valet-de-[couleur].jpg`
- `cavalier-de-[couleur].jpg`
- `reine-de-[couleur].jpg`
- `roi-de-[couleur].jpg`

Exemples:
- `as-de-batons.jpg`
- `valet-de-coupes.jpg`
- `roi-de-deniers.jpg`

**Où trouver les images:**
- Utilisez des images du domaine public
- Ou achetez une licence pour un deck commercial
- Assurez-vous que les images sont claires et bien éclairées pour une meilleure analyse par Claude

## Utilisation

### Démarrer le Backend

```bash
cd backend
npm start
```

Le serveur démarre sur http://localhost:3001

Pour le mode développement avec auto-reload:

```bash
npm run dev
```

### Démarrer le Frontend

Dans un autre terminal:

```bash
cd frontend
npm start
```

L'application s'ouvre sur http://localhost:3000

## Providers AI

L'application supporte deux providers AI pour générer les interprétations:

### Option 1: Anthropic (Direct)

**Avantages:**
- Accès direct à l'API Claude
- Performance optimale
- Derniers modèles Claude disponibles

**Configuration:**
```env
AI_PROVIDER=anthropic
ANTHROPIC_API_KEY=sk-ant-votre-clé
AI_MODEL=claude-sonnet-4-20250514  # Optionnel
```

Obtenir une clé: https://console.anthropic.com/

### Option 2: OpenRouter (Multi-Modèles)

**Avantages:**
- Accès à plusieurs modèles (Claude, GPT-4V, Gemini, etc.)
- Un seul compte pour plusieurs providers
- Tarification compétitive selon le modèle
- Facilité de test et comparaison

**Configuration:**
```env
AI_PROVIDER=openrouter
OPENROUTER_API_KEY=sk-or-votre-clé
AI_MODEL=anthropic/claude-3.5-sonnet  # Ou autre modèle
```

**Modèles supportés avec vision:**
- `anthropic/claude-3.5-sonnet` - Recommandé (qualité/coût optimal)
- `openai/gpt-4-turbo` - Alternative OpenAI
- `google/gemini-pro-vision` - Option économique
- Et beaucoup d'autres sur https://openrouter.ai/models

Obtenir une clé: https://openrouter.ai/

### Changement de Provider

Pour changer de provider, il suffit de modifier `AI_PROVIDER` dans `.env` et redémarrer le backend:

```bash
# Passer à OpenRouter
AI_PROVIDER=openrouter

# Revenir à Anthropic
AI_PROVIDER=anthropic
```

## Types de Tirages

1. **Tirage Simple** (1 carte) - Réponse directe à une question
2. **Tirage à 3 Cartes** - Passé, Présent, Futur
3. **Tirage en Croix** (5 cartes) - Analyse approfondie
   - Position 1: Situation actuelle
   - Position 2: Obstacles
   - Position 3: Atouts
   - Position 4: Passé récent
   - Position 5: Issue probable
4. **Tirage Relationnel** (5 cartes) - Questions de relations
   - Position 1: Vous
   - Position 2: L'autre
   - Position 3: La relation
   - Position 4: Obstacles
   - Position 5: Potentiel

## API Endpoints

### POST /api/tarot/reading

Créer un nouveau tirage.

**Request:**
```json
{
  "question": "Quelle direction dois-je prendre?",
  "spreadType": "tirage-trois-cartes"
}
```

**Response:**
```json
{
  "readingId": "1234567890",
  "question": "Quelle direction dois-je prendre?",
  "spreadType": "tirage-trois-cartes",
  "cards": [
    {
      "id": 5,
      "name": "Le Pape",
      "position": {
        "position": 1,
        "meaning": "Passé"
      },
      "fileName": "le-pape.jpg"
    }
  ],
  "interpretation": "Interprétation détaillée par Claude...",
  "createdAt": "2025-10-21T12:00:00.000Z"
}
```

### GET /api/tarot/card/:cardId

Obtenir la description d'une carte spécifique.

**Response:**
```json
{
  "card": {
    "id": 5,
    "name": "Le Pape"
  },
  "description": "Le Pape représente..."
}
```

### GET /health

Vérifier l'état du serveur.

**Response:**
```json
{
  "status": "ok"
}
```

## Coûts et Limitations

### API Claude

- Modèle utilisé: `claude-sonnet-4-20250514`
- Max tokens par interprétation: 2000
- Max tokens par description de carte: 500

**Estimation des coûts:**
- Tirage simple (1 carte): ~0.01-0.02$
- Tirage à 3 cartes: ~0.02-0.04$
- Tirage en croix (5 cartes): ~0.03-0.06$

Surveillez votre utilisation sur: https://console.anthropic.com/

### Rate Limiting

Aucune limitation n'est actuellement implémentée. En production, considérez:
- Rate limiting par IP
- Authentification utilisateur
- Cache pour les descriptions de cartes communes

## Avertissements Légaux

**Important:** Cette application est fournie à des fins de **divertissement uniquement**.

- ❌ Ne constitue pas des conseils médicaux, légaux ou financiers
- ❌ Les interprétations ne doivent pas être utilisées pour prendre des décisions importantes
- ✅ Contenu généré par IA (Claude)
- ✅ Respect de la vie privée des utilisateurs

Ajoutez des disclaimers appropriés avant de déployer en production.

## Déploiement

### Frontend (Vercel/Netlify)

1. Build le frontend:
   ```bash
   cd frontend
   npm run build
   ```

2. Déployez le dossier `build/` sur Vercel ou Netlify

3. Configurez la variable d'environnement:
   - `REACT_APP_API_URL`: URL de votre backend en production

### Backend (Railway/Render)

1. Poussez votre code sur GitHub

2. Connectez Railway ou Render à votre repository

3. Configurez les variables d'environnement:
   - `ANTHROPIC_API_KEY`: Votre clé API
   - `PORT`: 3001 (ou laissez Railway/Render définir)
   - `NODE_ENV`: production

4. Assurez-vous que les images de cartes sont incluses dans le déploiement

## Développement Futur

### Phase 2
- [ ] Authentification utilisateur (JWT)
- [ ] Base de données (PostgreSQL)
- [ ] Historique des tirages
- [ ] Sauvegarde des favoris

### Phase 3
- [ ] Animations avancées avec Framer Motion
- [ ] Mode hors ligne (PWA)
- [ ] Audio ambiant
- [ ] Tirages personnalisés

### Phase 4
- [ ] Application mobile (React Native)
- [ ] Notifications de tirage quotidien
- [ ] Communauté et partage
- [ ] Abonnement premium

## Dépannage

### Backend ne démarre pas

- Vérifiez que `.env` contient `ANTHROPIC_API_KEY`
- Vérifiez que le port 3001 n'est pas déjà utilisé
- Vérifiez les logs pour les erreurs de dépendances

### Frontend ne peut pas se connecter au backend

- Vérifiez que le backend est démarré
- Vérifiez `REACT_APP_API_URL` dans `.env`
- Vérifiez la console du navigateur pour les erreurs CORS

### Erreur "Image non trouvée"

- Vérifiez que toutes les 78 images sont dans `backend/public/images/cartes/`
- Vérifiez les noms de fichiers (minuscules, kebab-case)
- Vérifiez les permissions de lecture des fichiers

### Erreur Claude API

- Vérifiez que votre clé API est valide
- Vérifiez votre quota/crédits sur console.anthropic.com
- Vérifiez que les images sont <5MB après conversion base64

## Support

Pour les problèmes liés à:
- **Claude API**: https://docs.anthropic.com/
- **React**: https://react.dev/
- **Express**: https://expressjs.com/

## Licence

[À définir]

## Auteur

[Votre nom]
