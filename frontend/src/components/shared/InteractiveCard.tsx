import React from 'react';

interface InteractiveCardProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  onClick?: () => void;
}

const InteractiveCard: React.FC<InteractiveCardProps> = ({ title, children, icon, onClick }) => {
  return (
    <div 
      className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-center mb-4">
        {icon && (
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 mr-3">
            {icon}
          </div>
        )}
        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      </div>
      <div>{children}</div>
    </div>
  );
};

export default InteractiveCard;