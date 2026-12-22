import * as React from 'react';

/**
 * InputError — from outreach-agent-design-system@0.1.0.
 */
export interface InputErrorProps {
  /** One message or several; nothing renders when empty. */
  messages?: string | string[];
  className?: string;
}

export declare const InputError: React.ComponentType<InputErrorProps>;
