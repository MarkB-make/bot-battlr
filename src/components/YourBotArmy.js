import React from 'react';
import BotCard from './BotCard';
import '../styles/YourBotArmy.css';

// Displays enlisted bots and calculates total army stats
const YourBotArmy = ({ armyBots, onRelease, onDischarge }) => {
  // Calculate total stats from all bots in the army
  const totalHealth = armyBots.reduce((sum, bot) => sum + bot.health, 0);
  const totalDamage = armyBots.reduce((sum, bot) => sum + bot.damage, 0);
  const totalArmor = armyBots.reduce((sum, bot) => sum + bot.armor, 0);

  return (
    <div className="your-bot-army">
      <h2>Your Bot Army ({armyBots.length})</h2>
      
      {/* Show army stats only if there are bots enlisted */}
      {armyBots.length > 0 && (
        <div className="army-stats">
          <div className="stat-box">
            <span>Total Health:</span>
            <strong>{totalHealth}</strong>
          </div>
          <div className="stat-box">
            <span>Total Damage:</span>
            <strong>{totalDamage}</strong>
          </div>
          <div className="stat-box">
            <span>Total Armor:</span>
            <strong>{totalArmor}</strong>
          </div>
        </div>
      )}

      {/* Show empty message if no bots, otherwise show army grid */}
      {armyBots.length === 0 ? (
        <p className="empty-message">No bots enlisted. Click on a bot to add it to your army!</p>
      ) : (
        <div className="army-grid">
          {/* Map through army bots and render each as a BotCard */}
          {armyBots.map(bot => (
            <BotCard
              key={bot.id}
              bot={bot}
              isInArmy={true}
              onRelease={onRelease}
              onDischarge={onDischarge}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default YourBotArmy;
