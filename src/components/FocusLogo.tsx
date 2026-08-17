import React from 'react';

interface FocusLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

export const FocusLogo: React.FC<FocusLogoProps> = ({
  size = 'md',
  showText = true,
  className = '',
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
    xl: 'w-14 h-14',
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <div className={`relative flex items-center justify-center ${iconSizes[size]} flex-shrink-0`}>
        {/* Exact reproduction of the Focus target icon with Natural Tones sage styling */}
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full text-[#8C9A86]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer segmented ring */}
          <circle
            cx="50"
            cy="50"
            r="42"
            stroke="currentColor"
            strokeWidth="6"
            strokeDasharray="52 14"
            strokeLinecap="round"
            className="transition-all duration-300 hover:rotate-45"
            style={{ transformOrigin: 'center' }}
          />
          {/* Middle segmented ring */}
          <circle
            cx="50"
            cy="50"
            r="28"
            stroke="currentColor"
            strokeWidth="6"
            strokeDasharray="36 9"
            strokeLinecap="round"
            className="transition-all duration-300 hover:-rotate-45"
            style={{ transformOrigin: 'center' }}
          />
          {/* Inner ring */}
          <circle
            cx="50"
            cy="50"
            r="14"
            stroke="currentColor"
            strokeWidth="6"
          />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className="text-xl font-bold tracking-tight text-[#2D2926] font-serif leading-tight">
            Focus
          </span>
          <span className="text-[11px] font-medium tracking-normal text-[#7A726A]">
            Productivity Portal
          </span>
        </div>
      )}
    </div>
  );
};
