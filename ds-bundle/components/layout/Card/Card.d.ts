import * as React from 'react';

/**
 * Card — from outreach-agent-design-system@0.1.0.
 */
export interface CardProps {
  /** Optional title row, sans 16px semibold. */
  title?: React.ReactNode;
  /** Something on the right of the title row, e.g. an action link or a Button size="sm". */
  action?: React.ReactNode;
  /** Padding on the body. Tables and lists that manage their own padding use `none`. */
  padding?: "md" | "lg" | "none";
  className?: string;
  id?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}

export declare const Card: React.ComponentType<CardProps>;
