# Tarot Card Reading Capability

## ADDED Requirements

### Requirement: Tarot Deck Management
The system SHALL maintain a complete 78-card Tarot de Marseille deck consisting of 22 Major Arcana and 56 Minor Arcana cards.

#### Scenario: Deck initialization
- **WHEN** the tarot service is initialized
- **THEN** all 78 cards are available with unique IDs, French names, and image file references

#### Scenario: Major Arcana structure
- **WHEN** accessing Major Arcana cards
- **THEN** 22 cards are available numbered 0-21 (Le Mat through Le Monde)

#### Scenario: Minor Arcana structure
- **WHEN** accessing Minor Arcana cards
- **THEN** 56 cards are available across 4 suits (Bâtons, Coupes, Épées, Deniers)
- **AND** each suit has 14 cards (As through Roi)

### Requirement: Card Drawing
The system SHALL support random card selection for readings.

#### Scenario: Draw specified number of cards
- **WHEN** requesting N cards for a reading
- **THEN** exactly N unique cards are returned from the shuffled deck
- **AND** no card appears twice in the same reading

#### Scenario: Card randomization
- **WHEN** cards are drawn multiple times
- **THEN** each draw produces a different random order
- **AND** all cards have equal probability of selection

### Requirement: Spread Type Support
The system SHALL support four distinct Tarot spread types with position-based meanings.

#### Scenario: Simple spread (1 card)
- **WHEN** "tirage-simple" is selected
- **THEN** 1 card is drawn
- **AND** position 1 means "La réponse" (The answer)

#### Scenario: Three-card spread
- **WHEN** "tirage-trois-cartes" is selected
- **THEN** 3 cards are drawn
- **AND** positions mean: 1=Passé, 2=Présent, 3=Futur

#### Scenario: Cross spread (5 cards)
- **WHEN** "tirage-croix" is selected
- **THEN** 5 cards are drawn
- **AND** positions mean: 1=Situation actuelle, 2=Obstacles, 3=Atouts, 4=Passé récent, 5=Issue probable

#### Scenario: Relational spread (5 cards)
- **WHEN** "tirage-relationnel" is selected
- **THEN** 5 cards are drawn
- **AND** positions mean: 1=Vous, 2=L'autre, 3=La relation, 4=Obstacles, 5=Potentiel

### Requirement: Card Image Association
The system SHALL associate each card with its corresponding image file.

#### Scenario: Image file naming
- **WHEN** a card is accessed
- **THEN** it includes a fileName property with kebab-case naming
- **AND** file names use lowercase French names with hyphens (e.g., "le-mat.jpg", "as-de-coupes.jpg")

#### Scenario: Image file loading
- **WHEN** a card image is requested
- **THEN** the system loads the file from the configured images directory
- **AND** returns an error if the file does not exist

### Requirement: Card Data Structure
Each card SHALL include: unique ID, French name, and image filename.

#### Scenario: Card object structure
- **WHEN** a card is returned
- **THEN** it contains properties: id (number), name (string), fileName (string)
- **AND** all properties are non-null

#### Scenario: French naming convention
- **WHEN** card names are displayed
- **THEN** they use proper French with articles (e.g., "Le Bateleur", "La Papesse", "L'Empereur")
- **AND** Arcane XIII is named "L'arcane sans nom"
