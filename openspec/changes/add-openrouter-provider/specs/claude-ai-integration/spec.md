# Claude AI Integration Capability

## ADDED Requirements

### Requirement: AI Provider Selection
The system SHALL support multiple AI provider backends through a configurable provider selection mechanism.

#### Scenario: Provider selection via environment variable
- **WHEN** AI_PROVIDER environment variable is set to "anthropic"
- **THEN** the system uses direct Anthropic Claude API
- **AND** requires ANTHROPIC_API_KEY to be configured

#### Scenario: OpenRouter provider selection
- **WHEN** AI_PROVIDER environment variable is set to "openrouter"
- **THEN** the system uses OpenRouter API
- **AND** requires OPENROUTER_API_KEY to be configured

#### Scenario: Default provider
- **WHEN** AI_PROVIDER environment variable is not set
- **THEN** the system defaults to "anthropic" provider
- **AND** maintains backward compatibility with existing deployments

### Requirement: OpenRouter API Integration
The system SHALL support OpenRouter as an AI provider using OpenAI-compatible API format.

#### Scenario: OpenRouter client initialization
- **WHEN** OpenRouter provider is selected
- **THEN** an OpenAI SDK client is initialized with OpenRouter base URL
- **AND** authenticated with OPENROUTER_API_KEY

#### Scenario: Image format conversion for OpenRouter
- **WHEN** sending images to OpenRouter
- **THEN** base64 images are converted from Anthropic format to OpenAI format
- **AND** formatted as data URI (data:image/jpeg;base64,...)

#### Scenario: OpenRouter reading interpretation
- **WHEN** generating interpretation via OpenRouter
- **THEN** the same system prompt and structure is used
- **AND** response text is extracted from OpenAI-compatible format

### Requirement: AI Model Configuration
The system SHALL allow model selection through environment configuration.

#### Scenario: Model selection for Anthropic
- **WHEN** using Anthropic provider
- **THEN** AI_MODEL defaults to "claude-sonnet-4-20250514"
- **AND** can be overridden via AI_MODEL environment variable

#### Scenario: Model selection for OpenRouter
- **WHEN** using OpenRouter provider
- **THEN** AI_MODEL defaults to "anthropic/claude-3.5-sonnet"
- **AND** supports any OpenRouter-available vision model

#### Scenario: Custom model specification
- **WHEN** AI_MODEL environment variable is explicitly set
- **THEN** that model is used for all AI requests
- **AND** overrides the default for the selected provider

### Requirement: Unified Service Interface
The system SHALL provide a unified service interface regardless of AI provider selected.

#### Scenario: Factory pattern provider selection
- **WHEN** the AI service is imported by controllers
- **THEN** the factory automatically selects the configured provider
- **AND** exports a service with identical interface (interpretReading, getCardDescription)

#### Scenario: Controller independence
- **WHEN** making AI interpretation requests from controllers
- **THEN** controllers use the same method calls regardless of provider
- **AND** do not need provider-specific logic

## MODIFIED Requirements

### Requirement: Error Handling
The system SHALL handle AI provider errors gracefully with generic error messages.

#### Scenario: Provider-agnostic error handling
- **WHEN** an AI provider error occurs
- **THEN** provider-specific details are logged server-side
- **AND** generic error message is returned to client
- **AND** error format is consistent across providers

#### Scenario: Provider-specific error logging
- **WHEN** Anthropic API returns an error
- **THEN** error is logged with "Erreur lors de l'appel à Claude:" prefix

#### Scenario: OpenRouter error logging
- **WHEN** OpenRouter API returns an error
- **THEN** error is logged with "Erreur OpenRouter:" prefix
- **AND** includes provider-specific error details

### Requirement: Environment Configuration
The system SHALL require appropriate API keys based on selected AI provider.

#### Scenario: Anthropic provider configuration
- **WHEN** AI_PROVIDER is "anthropic" or unset
- **THEN** ANTHROPIC_API_KEY must be configured
- **AND** missing key causes initialization error

#### Scenario: OpenRouter provider configuration
- **WHEN** AI_PROVIDER is "openrouter"
- **THEN** OPENROUTER_API_KEY must be configured
- **AND** missing key causes initialization error

#### Scenario: Invalid provider selection
- **WHEN** AI_PROVIDER is set to unsupported value
- **THEN** system logs error about unknown provider
- **AND** falls back to default "anthropic" provider
