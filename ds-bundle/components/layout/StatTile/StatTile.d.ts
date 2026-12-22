import * as React from 'react';

/**
 * StatTile — from outreach-agent-design-system@0.1.0.
 */
export interface StatTileProps {
  /** Uppercase caption above the number, e.g. "Sent". */
  label: string;
  /** The big number, already formatted. */
  value: React.ReactNode;
  /** One line of muted context under it, e.g. "12.5% of sent". */
  sub?: React.ReactNode;
  className?: string;
}

export declare const StatTile: React.ComponentType<StatTileProps>;
