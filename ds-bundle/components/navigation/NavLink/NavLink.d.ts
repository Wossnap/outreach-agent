import * as React from 'react';

/**
 * NavLink — from outreach-agent-design-system@0.1.0.
 */
export interface NavLinkProps {
  /** The current page gets a navy underline and ink text. */
  active?: boolean;
  /** A count shown as a small navy pill after the label, e.g. pending approvals. */
  badge?: React.ReactNode;
  className?: string;
  id?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
}

export declare const NavLink: React.ComponentType<NavLinkProps>;
