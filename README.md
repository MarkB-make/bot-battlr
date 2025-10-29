# Bot Battlr 🤖

Build your own bot army! This is a fun React app where you can browse robots, recruit them, and manage your squad.

## What Can You Do?

- **Browse Bots**: See all available robots with their stats and catchphrases
- **Recruit Bots**: Click a bot to add it to your army (no duplicates!)
- **Remove Bots**: Click a bot in your army to send it back
- **Fire Bots**: Click the red × button to permanently delete a bot
- **Track Stats**: See your total army health, damage, and armor

## Getting Started

### What You Need

- Node.js and npm installed

### Setup (3 steps)

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the backend** (open a terminal in the project folder)
   ```bash
   json-server --watch db.json --port 8001
   ```
   The backend runs at `http://localhost:8001`

3. **Start the app** (open another terminal)
   ```bash
   npm start
   ```
   The app opens at `http://localhost:3000`

## Project Layout

```
bot-battlr/
├── src/components/
│   ├── BotCard.js          - Individual bot card
│   ├── BotCollection.js    - All bots in a grid
│   └── YourBotArmy.js      - Your recruited bots
├── src/App.js              - Main app & logic
├── db.json                 - Bot data
└── README.md
```

## How It Works

- **App.js** manages all the state (bots, your army)
- Fetches bot data from the backend when it loads
- **YourBotArmy** shows bots you've recruited + total stats
- **BotCollection** shows all available bots
- Click any bot to recruit or remove it
- Click the red × to permanently delete a bot

## Troubleshooting

**"Unable to load bots" error?**
- Make sure `json-server` is running in another terminal
- Check that it's on `http://localhost:8001`

**Port already in use?**
- Use a different port: `json-server --watch db.json --port 8002`
- Or for React: `PORT=3001 npm start`

## What You'll Learn

- React components & props
- State management (useState, useEffect)
- Fetching data from a backend API
- Handling user clicks and events
- Conditional rendering
- Array operations (map, filter, reduce)
# bot-battlr
