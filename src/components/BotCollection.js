import React from 'react';
import BotCard from './BotCard';
import '../styles/BotCollection.css';

// Displays all available bots that can be enlisted
const BotCollection = ({ bots, armyBots, onEnlist, onDischarge }) => {
  return (
    <div className="bot-collection">
      <h2>Bot Collection</h2>
      <div className="collection-grid">
        {bots.map(bot => {
          // Check if this bot is already in the army
          const isInArmy = armyBots.some(armyBot => armyBot.id === bot.id);
          
          return (
            <BotCard
              key={bot.id}
              bot={bot}
              isInArmy={isInArmy}
              onEnlist={onEnlist}
              onDischarge={onDischarge}
            />
          );
        })}
      </div>
    </div>
  );
};

export default BotCollection;