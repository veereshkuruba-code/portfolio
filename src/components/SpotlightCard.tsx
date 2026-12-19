'use client';

import React, { ReactNode, useState } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
}) => {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        setPointer({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });
      }}
      className={`relative isolate overflow-hidden ${className}`}
      style={{
        backgroundImage: `radial-gradient(420px circle at ${pointer.x}px ${pointer.y}px, rgb(var(--color-accent-rgb) / 0.1), transparent 70%)`,
      }}
    >
      {children}
    </div>
  );
};
