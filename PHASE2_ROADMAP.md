# Phase 2: Editor & Multiple Models

## Timeline
Weeks 5-8

## Objectives
- Advanced visual editor with live preview
- Support for 7 AI models
- Batch generation (4-10 images at once)
- Enhanced history/discovery
- Light marketplace features

## Key Features

### 1. Visual Editor
- Konva.js canvas
- Adjustable size selector (512, 768, 1024)
- Real-time guidance scale slider
- Quality selector
- Preview without consuming credits

### 2. Model Expansion
- Add 6 more models (total 7)
- Model selector with cost display
- Time estimate per model
- Model descriptions & badges

### 3. Generation Management
- Batch generation endpoint
- Parallel job queue (Bull + Redis)
- WebSocket updates for real-time status
- Fallback to polling

### 4. Marketplace Light
- /discover page with trending public generations
- Like/favorite system
- Public toggle on generations
- Leaderboard (optional)

### 5. History Improvements
- Advanced filtering (model, date, status)
- Search by prompt
- Infinite scroll pagination
- Regenerate with same prompt

## Database Changes
- Add generations.parentId for variations
- Add generations.isPublic for marketplace
- Add GenerationLike table

## New Dependencies
- konva (canvas library)
- socket.io-client (websockets)
- redis (already in package.json)
- bull (job queue, already in package.json)

## API Endpoints
- POST `/api/generations/batch` - Create 4 generations
- POST `/api/generations/[id]/like` - Like a generation
- GET `/api/discover/trending` - Get trending generations
- POST `/api/generations/[id]/regenerate` - Regenerate with same params

## UI Components
- Editor component with Konva
- ModelSelector with cost display
- BatchGenerationSelector
- TrendingCard
- ModelTimeBadge

## Testing Requirements
- Batch generation completes in < 3 min
- Editor load time < 1s
- No lag on canvas interactions
