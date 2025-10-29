import React, { useState, useEffect } from 'react';
import BotCollection from './components/BotCollection';
import YourBotArmy from './components/YourBotArmy';
import './App.css';

function App() {
  const [bots, setBots] = useState([]);
  const [armyBots, setArmyBots] = useState([]);

  // Fetch bots from the API on component mount
  useEffect(() => {
    fetch('http://localhost:8001/bots')
      .then(response => response.json())
      .then(data => setBots(data))
      .catch(error => console.error('Error fetching bots:', error));
  }, []);

  // Add bot to army
  const enlistBot = (bot) => {
    // Check if bot is already in army
    if (!armyBots.find(b => b.id === bot.id)) {
      setArmyBots([...armyBots, bot]);
    }
  };

  // Remove bot from army (temporary - bot still exists in backend)
  const releaseBot = (botId) => {
    setArmyBots(armyBots.filter(bot => bot.id !== botId));
  };

  // Permanently delete bot from backend and remove from army
  const dischargeBot = (botId) => {
    fetch(`http://localhost:8001/bots/${botId}`, {
      method: 'DELETE',
    })
      .then(() => {
        setBots(bots.filter(bot => bot.id !== botId));
        setArmyBots(armyBots.filter(bot => bot.id !== botId));
      })
      .catch(error => console.error('Error discharging bot:', error));
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🤖 Bot Battlr 🤖</h1>
        <p>Build Your Ultimate Bot Army!</p>
      </header>
      
      <YourBotArmy 
        armyBots={armyBots} 
        onRelease={releaseBot} 
        onDischarge={dischargeBot} 
      />
      
      <BotCollection 
        bots={bots} 
        armyBots={armyBots} 
        onEnlist={enlistBot} 
        onDischarge={dischargeBot} 
      />
    </div>
  );
}

export default App;