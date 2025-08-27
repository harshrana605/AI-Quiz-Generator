// client/src/components/OptionCard.jsx
import React from 'react';
import { FaCheckCircle } from 'react-icons/fa'; // npm install react-icons

const OptionCard = ({ option, isSelected, isCorrect, showResult, onSelect, questionType }) => {
  let cardClasses = "card-neon p-4 cursor-pointer relative flex items-center justify-between ";
  let textClasses = "flex-grow pr-4 text-lg ";
  let shadowColor = 'shadow-neon-blue/20'; // Default hover shadow

  if (isSelected) {
    cardClasses += "border-neon-purple shadow-neon-sm ";
    shadowColor = 'shadow-neon-purple/50';
  } else {
    cardClasses += "border-gray-700 hover:border-neon-blue hover:shadow-neon-sm hover:shadow-neon-blue/30 ";
  }

  if (showResult) {
    if (isCorrect) {
      cardClasses += "!border-neon-green !shadow-neon-md !shadow-neon-green/50";
      textClasses += "text-neon-green";
    } else if (isSelected && !isCorrect) {
      cardClasses += "!border-neon-pink !shadow-neon-md !shadow-neon-pink/50";
      textClasses += "text-neon-pink line-through";
    } else {
      cardClasses += "border-gray-800 opacity-70"; // Dim unselected incorrect options
    }
  }

  return (
    <div
      className={`${cardClasses} transition-all duration-300 ease-in-out transform`}
      style={{ boxShadow: isSelected ? `0 0 8px var(--neon-purple-rgb)` : '' }}
      onClick={() => onSelect(option)}
    >
      <span className={textClasses}>
        {option}
      </span>
      {isSelected && (
        <FaCheckCircle
          className="text-neon-green ml-2 animation-tickAppear flex-shrink-0"
          size={20}
          style={{ '--tw-shadow-color': 'var(--neon-green-rgb)' }}
        />
      )}
    </div>
  );
};

export default OptionCard;