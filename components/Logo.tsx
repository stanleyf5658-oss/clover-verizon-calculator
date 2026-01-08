import React from 'react';

interface LogoProps {
  variant?: 'stacked' | 'inline';
  theme?: 'dark' | 'light';
}

const Logo: React.FC<LogoProps> = ({ variant = 'stacked', theme = 'light' }) => {
  const textColor = theme === 'dark' ? 'text-white' : 'text-clover-green';

  if (variant === 'inline') {
    return (
      <div className={`font-header font-bold text-2xl tracking-[3px] uppercase ${textColor}`}>
        Clover Growth Partners
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center ${textColor}`}>
      {/* Increased weight to ExtraBold (800) to match the brand logo's visual weight */}
      <div className="font-header font-extrabold text-[36px] md:text-[42px] tracking-[1px] leading-none uppercase">
        Clover
      </div>
      {/* Adjusted subtext for better hierarchy and alignment */}
      <div className="font-header font-semibold text-[13px] md:text-[15px] tracking-[4px] leading-tight uppercase mt-1">
        Growth Partners
      </div>
    </div>
  );
};

export default Logo;