import OpenAI from 'openai';

class OpenRouterService {
  constructor() {
    this.client = new OpenAI({
      apiKey: process.env.OPENROUTER_API_KEY,
      baseURL: 'https://openrouter.ai/api/v1',
    });
    // Default model for OpenRouter
    this.defaultModel = 'anthropic/claude-3.5-sonnet';
  }

  /**
   * Get the model to use (from env or default)
   */
  getModel() {
    return process.env.AI_MODEL || this.defaultModel;
  }

  /**
   * Convert Anthropic-style base64 images to OpenAI-style data URIs
   */
  convertImageFormat(card) {
    const mediaType = card.fileName.endsWith('.png') ? 'image/png' : 'image/jpeg';
    return {
      type: 'image_url',
      image_url: {
        url: `data:${mediaType};base64,${card.imageBase64}`
      }
    };
  }

  /**
   * Génère une interprétation basée sur les cartes tirées
   */
  async interpretReading(cards, question, spreadType) {
    // Convertir les images au format OpenAI
    const cardImages = cards.map(card => this.convertImageFormat(card));

    // Construire le prompt système
    const systemPrompt = `Tu es un expert en tarologie, spécialisé dans le Tarot de Marseille.
Tu dois fournir des interprétations profondes, nuancées et personnalisées basées sur :
- Les cartes tirées et leur position dans le tirage
- La question posée par le consultant
- Le type de tirage utilisé
- Les symboles et la symbolique traditionnelle du Tarot de Marseille

Ton style doit être :
- Bienveillant et encourageant
- Précis et structuré
- Évocateur sans être dogmatique
- Adapté au niveau de connaissance du consultant`;

    // Construire le message utilisateur avec texte et images
    const userContent = [
      {
        type: 'text',
        text: `Type de tirage : ${spreadType}
Question du consultant : "${question}"

Voici les cartes tirées dans l'ordre. Analyse chaque carte selon sa position dans le tirage, puis fournis une synthèse globale.

Structure ta réponse ainsi :
1. Analyse de chaque carte (nom, symbolique, signification dans sa position)
2. Synthèse du tirage
3. Conseils pratiques
4. Message final encourageant`
      },
      ...cardImages
    ];

    try {
      const response = await this.client.chat.completions.create({
        model: this.getModel(),
        max_tokens: 2000,
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: userContent
          }
        ]
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Erreur OpenRouter:', error);
      throw error;
    }
  }

  /**
   * Obtenir une description d'une carte spécifique
   */
  async getCardDescription(cardImageBase64, cardName, mediaType = 'image/jpeg') {
    try {
      const response = await this.client.chat.completions.create({
        model: this.getModel(),
        max_tokens: 500,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: `Décris brièvement cette carte du Tarot de Marseille : ${cardName}.
Mentionne ses symboles principaux et sa signification générale en 2-3 phrases.`
              },
              {
                type: 'image_url',
                image_url: {
                  url: `data:${mediaType};base64,${cardImageBase64}`
                }
              }
            ]
          }
        ]
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Erreur lors de la description de la carte (OpenRouter):', error);
      throw error;
    }
  }
}

export default new OpenRouterService();
