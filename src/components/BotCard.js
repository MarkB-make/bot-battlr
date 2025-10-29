import React from 'react';
import '../styles/BotCard.css';

// Bot card component - displays bot info and handles enlist/release/discharge actions
const BotCard = ({ bot, isInArmy, onEnlist, onRelease, onDischarge }) => {
  // Handle card click - enlist if not in army, release if in army
  const handleClick = () => {
    if (isInArmy) {
      onRelease(bot.id);
    } else {
      onEnlist(bot);
    }
  };

  // Handle discharge button - stops click from bubbling up and calls onDischarge
  const handleDischarge = (e) => {
    e.stopPropagation();
    onDischarge(bot.id);
  };

  return (
    <div className="bot-card" onClick={handleClick}>
      {/* Header with bot name and discharge button (only shows if in army) */}
      <div className="bot-card-header">
        <h3>{bot.name}</h3>
        {isInArmy && (
          <button className="discharge-btn" onClick={handleDischarge}>
            ×
          </button>
        )}
      </div>

      {/* Bot avatar image */}
      <img src={bot.avatar_url} alt={bot.name} className="bot-avatar" />

      {/* Bot catchphrase */}
      <p className="bot-catchphrase">"{bot.catchphrase}"</p>

      {/* Display bot stats: health, damage, armor */}
      <div className="bot-stats">
        <div className="stat">
          <span className="stat-label">Health:</span>
          <span className="stat-value">{bot.health}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Damage:</span>
          <span className="stat-value">{bot.damage}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Armor:</span>
          <span className="stat-value">{bot.armor}</span>
        </div>
      </div>

      {/* Bot class type */}
      <p className="bot-class">Class: <strong>{bot.bot_class}</strong></p>

      {/* Action button - changes text and styling based on isInArmy */}
      <button className={`action-btn ${isInArmy ? 'release' : 'enlist'}`}>
        {isInArmy ? 'Release from Army' : 'Enlist'}
      </button>
    </div>
  );
};

export default BotCard;
