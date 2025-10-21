# Claude AI Integration Capability

## ADDED Requirements

### Requirement: Claude API Client Initialization
The system SHALL initialize an Anthropic Claude API client with proper authentication.

#### Scenario: API client creation
- **WHEN** the Claude service is initialized
- **THEN** an Anthropic client is created with the API key from environment variables
- **AND** the client is ready to accept messages

#### Scenario: Missing API key
- **WHEN** the ANTHROPIC_API_KEY environment variable is not set
- **THEN** the system logs an error
- **AND** API calls fail with a descriptive error message

### Requirement: Image to Base64 Conversion
The system SHALL convert Tarot card image files to base64 format for Claude API submission.

#### Scenario: Convert JPEG image
- **WHEN** a card image file path is provided
- **THEN** the file is read from disk
- **AND** converted to base64 string
- **AND** returned with media type "image/jpeg"

#### Scenario: Convert PNG image
- **WHEN** a PNG card image file path is provided
- **THEN** the file is converted to base64
- **AND** returned with media type "image/png"

#### Scenario: Missing image file
- **WHEN** an image file does not exist at the specified path
- **THEN** an error is thrown indicating the missing file
- **AND** includes the attempted file path

### Requirement: Reading Interpretation Generation
The system SHALL generate personalized Tarot reading interpretations using Claude's vision API.

#### Scenario: Multi-card reading interpretation
- **WHEN** cards, question, and spread type are provided
- **THEN** a prompt is constructed with card images and context
- **AND** submitted to Claude API with vision support
- **AND** a structured interpretation is returned

#### Scenario: System prompt configuration
- **WHEN** generating an interpretation
- **THEN** a system prompt establishes Claude as a Tarot expert
- **AND** specifies interpretation style (bienveillant, précis, évocateur)
- **AND** references Tarot de Marseille symbolism

#### Scenario: User message structure
- **WHEN** constructing the user message
- **THEN** it includes: spread type, user question, card images in order
- **AND** requests structured output: card analysis, synthesis, advice, final message

#### Scenario: Token limit compliance
- **WHEN** requesting an interpretation
- **THEN** max_tokens is set to 2000
- **AND** the model used is "claude-sonnet-4-20250514"

### Requirement: Single Card Description
The system SHALL generate brief descriptions of individual Tarot cards.

#### Scenario: Card description request
- **WHEN** a single card image and name are provided
- **THEN** Claude analyzes the card image
- **AND** returns a 2-3 sentence description
- **AND** includes main symbols and general meaning

#### Scenario: Description token limit
- **WHEN** requesting a card description
- **THEN** max_tokens is set to 500
- **AND** the response is concise

### Requirement: Error Handling
The system SHALL handle Claude API errors gracefully.

#### Scenario: API call failure
- **WHEN** a Claude API call fails
- **THEN** the error is logged with details
- **AND** a descriptive error is thrown to the caller
- **AND** the original error context is preserved

#### Scenario: Rate limit exceeded
- **WHEN** Claude API returns a rate limit error
- **THEN** the error message indicates rate limiting
- **AND** suggests waiting before retry

### Requirement: Response Format
Claude API responses SHALL be extracted and returned as plain text interpretations.

#### Scenario: Extract text from response
- **WHEN** Claude API returns a successful response
- **THEN** the text content is extracted from response.content[0].text
- **AND** returned to the caller as a string

#### Scenario: Preserve formatting
- **WHEN** Claude returns formatted text (line breaks, structure)
- **THEN** all formatting is preserved in the returned string
