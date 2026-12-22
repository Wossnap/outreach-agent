import * as React from 'react';

/**
 * Banner — from outreach-agent-design-system@0.1.0.
 */
export interface BannerProps {
  /** info = sand panel with hairline (flashes, notes); warn = gold border; danger = brick border and text. */
  tone?: "info" | "warn" | "danger";
  className?: string;
  id?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}

export declare const Banner: React.ComponentType<BannerProps>;
