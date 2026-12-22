import * as React from 'react';

/**
 * Button — from outreach-agent-design-system@0.1.0.
 * @replaces button
 */
export interface ButtonProps {
  /** primary = solid navy (one per view), secondary = ghost outline, danger = brick outline for destructive actions. */
  variant?: "danger" | "primary" | "secondary";
  /** sm for toolbars and table rows. */
  size?: "md" | "sm";
  className?: string;
  id?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}

export declare const Button: React.ComponentType<ButtonProps>;
