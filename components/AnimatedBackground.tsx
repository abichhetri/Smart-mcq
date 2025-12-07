
import React, { useMemo } from 'react';
import { MATH_SYMBOLS } from '../constants';

const AnimatedBackground: React.FC = () => {
  const symbols = useMemo(() => {
    return MATH_SYMBOLS.map((symbol, index) => {
      const sizeClass = ['text-lg', 'text-xl', 'text-2xl', 'text-3xl', 'text-4xl'][Math.floor(Math.random() * 5)];
      const style = {
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        animationName: index % 2 === 0 ? 'float' : 'float-reverse',
        animationDuration: `${Math.random() * 20 + 15}s`,
        animationDelay: `${Math.random() * 5}s`,
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
      };
      return (
        <span
          key={index}
          className={`absolute text-blue-300/50 dark:text-blue-500/30 font-mono ${sizeClass}`}
          style={style}
        >
          {symbol}
        </span>
      );
    });
  }, []);

  return (
    <div className="absolute top-0 left-0 w-full h-full z-0">
      {symbols}
    </div>
  );
};

export default AnimatedBackground;
