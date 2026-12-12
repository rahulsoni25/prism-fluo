'use client';
import { useId } from 'react';

/** PRISM logo mark: a prism outline with the four-lens spectrum inside. */
export default function PrismMark({ size = 22 }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
      <path d="M13 2 L24 22 H2 Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M13 9 L18 18 H8 Z" fill={`url(#pm${id})`} />
      <defs>
        <linearGradient id={`pm${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#6366f1" />
          <stop offset="0.35" stopColor="#f59e0b" />
          <stop offset="0.7" stopColor="#14b8a6" />
          <stop offset="1" stopColor="#ec4899" />
        </linearGradient>
      </defs>
    </svg>
  );
}
