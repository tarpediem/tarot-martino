import claudeService from './claudeService.js';
import openrouterService from './openrouterService.js';

// Select AI provider based on environment variable
const provider = process.env.AI_PROVIDER || 'anthropic';

const services = {
  anthropic: claudeService,
  openrouter: openrouterService
};

// Get the selected service or fallback to anthropic
const selectedService = services[provider];

if (!selectedService) {
  console.warn(`Unknown AI provider "${provider}", falling back to "anthropic"`);
}

// Export the selected service (or default to anthropic if unknown)
export default selectedService || claudeService;
