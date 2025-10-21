# Web API Capability

## ADDED Requirements

### Requirement: Express Server Setup
The system SHALL run an Express.js HTTP server with proper middleware configuration.

#### Scenario: Server initialization
- **WHEN** the server starts
- **THEN** Express app is created and listens on configured PORT
- **AND** CORS middleware is enabled for cross-origin requests
- **AND** JSON body parsing middleware is active

#### Scenario: Static file serving
- **WHEN** the server is running
- **THEN** the /images route serves files from public/images directory
- **AND** card images are accessible via HTTP

#### Scenario: Health check endpoint
- **WHEN** GET /health is requested
- **THEN** response status is 200
- **AND** response body is {"status": "ok"}

### Requirement: Create Reading Endpoint
The system SHALL provide a POST endpoint to create new Tarot readings.

#### Scenario: Successful reading creation
- **WHEN** POST /api/tarot/reading with valid question and spreadType
- **THEN** cards are drawn according to spread type
- **AND** images are loaded and converted to base64
- **AND** Claude generates interpretation
- **AND** response includes: readingId, question, spreadType, cards, interpretation, createdAt

#### Scenario: Missing question
- **WHEN** POST /api/tarot/reading without question field
- **THEN** response status is 400
- **AND** error message indicates "Question et type de tirage requis"

#### Scenario: Missing spread type
- **WHEN** POST /api/tarot/reading without spreadType field
- **THEN** response status is 400
- **AND** error message indicates "Question et type de tirage requis"

#### Scenario: Invalid spread type
- **WHEN** POST /api/tarot/reading with unknown spreadType
- **THEN** the default spread (tirage-simple) is used
- **OR** an error is returned indicating invalid spread type

#### Scenario: Server error during reading
- **WHEN** an error occurs during card drawing or interpretation
- **THEN** response status is 500
- **AND** error message is "Erreur lors de la génération du tirage"
- **AND** error details are included if available

### Requirement: Card Response Format
Reading responses SHALL exclude base64 image data to minimize bandwidth.

#### Scenario: Card data in response
- **WHEN** a reading is successfully created
- **THEN** each card in the response includes: id, name, position, fileName
- **AND** base64 imageData is NOT included
- **AND** frontend can load images using fileName from static assets

#### Scenario: Position information
- **WHEN** cards are returned
- **THEN** each card includes position object with: position (number) and meaning (string)

### Requirement: Get Card Description Endpoint
The system SHALL provide a GET endpoint to retrieve single card descriptions.

#### Scenario: Successful card description
- **WHEN** GET /api/tarot/card/:cardId with valid numeric ID
- **THEN** the card is found in the deck
- **AND** image is loaded and sent to Claude
- **AND** response includes: card {id, name}, description (string)

#### Scenario: Card not found
- **WHEN** GET /api/tarot/card/:cardId with non-existent ID
- **THEN** response status is 404
- **AND** error message is "Carte non trouvée"

#### Scenario: Invalid card ID format
- **WHEN** GET /api/tarot/card/:cardId with non-numeric ID
- **THEN** card lookup fails
- **AND** response status is 404

### Requirement: CORS Configuration
The API SHALL accept requests from frontend origins.

#### Scenario: Cross-origin request
- **WHEN** a request comes from a different origin (frontend)
- **THEN** CORS headers are included in response
- **AND** request is processed normally

### Requirement: Error Response Format
All API errors SHALL return consistent JSON error objects.

#### Scenario: Error response structure
- **WHEN** an error occurs
- **THEN** response body contains {error: "message"}
- **AND** optionally includes {details: "technical details"}
- **AND** appropriate HTTP status code is used

#### Scenario: 400 Bad Request errors
- **WHEN** client sends invalid input
- **THEN** status code is 400
- **AND** error message describes the validation failure

#### Scenario: 404 Not Found errors
- **WHEN** resource is not found
- **THEN** status code is 404
- **AND** error message indicates what was not found

#### Scenario: 500 Internal Server errors
- **WHEN** an unexpected error occurs
- **THEN** status code is 500
- **AND** error message is user-friendly
- **AND** technical details are logged server-side

### Requirement: Request Validation
The system SHALL validate incoming requests before processing.

#### Scenario: Reading request validation
- **WHEN** POST /api/tarot/reading is received
- **THEN** question field is checked for presence and non-empty value
- **AND** spreadType field is checked for presence
- **AND** validation failures return 400 status before processing

### Requirement: Logging
The system SHALL log important events and errors.

#### Scenario: Startup logging
- **WHEN** the server starts successfully
- **THEN** a message is logged: "Serveur démarré sur le port {PORT}"

#### Scenario: Error logging
- **WHEN** an error occurs during request processing
- **THEN** error details are logged to console
- **AND** include error type, message, and stack trace
