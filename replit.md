# Overview

This is a Facebook Messenger chatbot called "Nexus" built with Node.js. The bot is designed to respond to commands in Facebook group chats and private messages, featuring an extensive command system with AI integration, games, utilities, and administrative tools. The bot uses the NewGen-FCA library for Facebook authentication and message handling.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Bot Framework Architecture

**Core Entry Point**: The bot initializes through `index.js`, which handles:
- Facebook authentication using the NewGen-FCA library with credentials stored in `config.js`
- Banner display using figlet for ASCII art
- Command and event handler registration
- HTTP server setup for web interface
- Auto-restart functionality tracking

**Command Handler Pattern**: Commands are stored in `src/commands/` and loaded dynamically. Each command module exports a configuration object and execution functions (`run`, `onStart`, `onChat`, `Nexus`). The handler supports:
- Prefix-based command execution (configurable per group)
- Permission levels (0=user, 1=admin, 2=owner)
- Cooldown management
- Reply callbacks for conversational interactions
- Multiple execution contexts (direct commands, chat triggers, reply handlers)

**Event System**: The `handlers/eventsHandler.js` processes Facebook events (group joins, leaves, name changes) by matching event types to corresponding event modules in `src/events/`.

## Data Storage Strategy

**JSON-based User/Group Data**: The `db.js` module provides CRUD operations for:
- User profiles (ID, name)
- Group settings (name, custom prefix, warned users)
- Ban lists (users and threads)
- Data persisted to `database/database.json`

**SQLite for Ephemeral State**: The `sqlite.js` module using better-sqlite3 manages:
- Restart status tracking
- Temporary data with auto-cleanup via cron jobs (every 2 hours)
- Stored in `database/nexus.db`

**State Files**: Various JSON files store operational state:
- `appState.json`: Facebook session cookies
- `fb_dtsg_data.json`: Facebook security tokens
- `restart.json`: Restart timestamp and thread info
- `NewGen-FCA.json`: FCA configuration flags

## Message Flow Architecture

**Incoming Message Pipeline**:
1. FCA receives message from Facebook
2. Message parsed and enriched with metadata
3. Ban checks (user/thread level)
4. Admin-only mode validation if enabled
5. Prefix detection (global or group-specific)
6. Command resolution and permission verification
7. Cooldown enforcement
8. Command execution with context injection

**Reply Context System**: The bot implements a callback-based reply system where:
- Commands can register reply listeners on sent messages
- User replies to bot messages trigger continuation functions
- Enables conversational AI interactions and multi-step workflows
- Managed through `replyManager` in command handlers

## AI Integration Pattern

**Multiple AI Providers**: Commands integrate various AI APIs:
- Google Gemini (via multiple endpoints for different features)
- Cohere for conversational AI
- Custom prompt APIs for image generation
- Each AI command maintains conversation history per user ID
- Conversation continuation through reply callbacks

**Image Generation**: Multiple image generation commands using:
- SDXL models with aspect ratio control
- Flux Pro for advanced image generation
- Custom prompt enhancement APIs
- Images cached locally before sending

## Permission & Security Model

**Three-Tier Permission System**:
- Level 0: All users
- Level 1: Bot administrators (defined in config.adminIds)
- Level 2: Group administrators (requires admin status in Facebook group)

**Ban System**: Dual-layer banning:
- User-level bans prevent specific users from using the bot
- Thread-level bans block entire groups
- Ban reasons tracked in database

**Admin-Only Mode**: Global toggle that restricts bot usage to administrators only, useful for maintenance or abuse prevention.

# External Dependencies

## Facebook Integration
- **newgen-fca**: Primary Facebook Chat API library for authentication and message handling
- **facebook-chat-api**: Alternative/backup Facebook API library
- Multiple FCA variants (ryuu-fca-api, ws3-fca) for redundancy

## AI & Machine Learning
- **@google/generative-ai**: Google's Gemini AI integration
- External AI APIs: Gemini Pro, Cohere, various image generation services via axios

## Media Processing
- **@xaviabot/fb-downloader**: Facebook video/content downloader
- **yt-search**: YouTube search for music commands
- **node-fetch**: HTTP client for API requests
- Image generation APIs (SDXL, Flux Pro, custom endpoints)

## Utilities
- **better-sqlite3**: SQLite database for ephemeral state
- **axios**: HTTP client for external API calls
- **chalk**: Terminal styling for logs
- **figlet**: ASCII art generation for banners
- **gradient-string**: Color gradient text styling
- **moment-timezone**: Timezone-aware date/time handling
- **node-cron**: Scheduled tasks (database cleanup)
- **systeminformation**: System metrics for stats command

## Development Tools
- **@babel/parser**: JavaScript code parsing for eval/cmd commands
- **acorn**: Alternative JavaScript parser
- **esbuild**: Fast JavaScript bundler
- **pastebin-js**: Code sharing via Pastebin
- **vm**: Sandboxed JavaScript execution

## Storage
- File system operations for caching media
- JSON files for persistent configuration and data
- SQLite for temporary state management