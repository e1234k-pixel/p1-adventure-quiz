import React from 'react';

export type MascotMood = 'happy' | 'cheer' | 'think';

interface MascotProps {
  mood?: MascotMood;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  bubble?: string;
  bubbleSide?: 'right' | 'top';
  animate?: boolean;
  className?: string;
  onClick?: () => void;
}

const SIZE_MAP = {
  sm: 'w-16 h-16 sm:w-20 sm:h-20',
  md: 'w-24 h-24 sm:w-28 sm:h-28',
  lg: 'w-32 h-32 sm:w-40 sm:h-40',
  xl: 'w-40 h-40 sm:w-52 sm:h-52',
};

const IMG_MAP: Record<MascotMood, string> = {
  happy: `${import.meta.env.BASE_URL}images/mascot_happy.png`,
  cheer: `${import.meta.env.BASE_URL}images/mascot_cheer.png`,
  think: `${import.meta.env.BASE_URL}images/mascot_think.png`,
};

export const Mascot: React.FC<MascotProps> = ({
  mood = 'happy',
  size = 'md',
  bubble,
  bubbleSide = 'right',
  animate = true,
  className = '',
  onClick,
}) => {
  const animClass =
    mood === 'cheer'
      ? 'animate-bounce-joy'
      : animate
        ? 'animate-float-slow'
        : '';

  const img = (
    <img
      src={IMG_MAP[mood]}
      alt="น้องมะลิ แมวเหมียวนักสำรวจ"
      onClick={onClick}
      draggable={false}
      className={`${SIZE_MAP[size]} object-contain select-none drop-shadow-[0_6px_12px_rgba(92,58,33,0.18)] ${animClass} ${onClick ? 'cursor-pointer active:scale-95 transition-transform' : ''}`}
    />
  );

  if (!bubble) {
    return <div className={`inline-flex items-center justify-center ${className}`}>{img}</div>;
  }

  if (bubbleSide === 'top') {
    return (
      <div className={`flex flex-col items-center gap-2 ${className}`}>
        <div className="relative bg-white border-[3px] border-[#F2D9AE] shadow-[0_4px_0_#E8CAA0] rounded-3xl px-4 py-2.5 text-center max-w-[260px] animate-pop-in">
          <p className="thai-text text-sm sm:text-base font-semibold text-[#4A3327]">{bubble}</p>
          <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-r-[3px] border-b-[3px] border-[#F2D9AE] rotate-45" />
        </div>
        {img}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 sm:gap-4 ${className}`}>
      {img}
      <div className="relative bg-white border-[3px] border-[#F2D9AE] shadow-[0_5px_0_#E8CAA0] rounded-3xl px-4 py-3 sm:px-5 sm:py-3.5 max-w-[320px] animate-pop-in">
        <span className="absolute top-1/2 -left-2.5 -translate-y-1/2 w-4 h-4 bg-white border-l-[3px] border-b-[3px] border-[#F2D9AE] rotate-45" />
        <p className="thai-text text-sm sm:text-base font-semibold text-[#4A3327]">{bubble}</p>
      </div>
    </div>
  );
};
