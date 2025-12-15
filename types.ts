import React from 'react';

export interface SectionProps {
  children: React.ReactNode;
  className?: string;
  align?: 'left' | 'right' | 'center';
}

export interface AnimationConfig {
  duration: number;
  ease: string;
}