import * as React from 'react';

/**
 * SegmentedToggle — from outreach-agent-design-system@0.1.0.
 */
export interface SegmentedToggleProps {
  options: SegmentedToggleOption[];
  /** The selected option's value. */
  value: string;
  onChange?: (value: string) => void;
  className?: string;
}

export declare const SegmentedToggle: React.ComponentType<SegmentedToggleProps>;
