import * as React from 'react';

/**
 * Pill — from outreach-agent-design-system@0.1.0.
 */
export interface PillProps {
  /** The meaning, not the colour. good = solid navy (ok, valid, healthy, sent, active); warn = gold outline (risky, pending,  */
  tone?: "warn" | "danger" | "good" | "neutral";
  className?: string;
  id?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}

export declare const Pill: React.ComponentType<PillProps>;
