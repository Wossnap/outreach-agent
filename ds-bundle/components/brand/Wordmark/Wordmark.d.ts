import * as React from 'react';

/**
 * Wordmark — from outreach-agent-design-system@0.1.0.
 */
export interface WordmarkProps {
  /** The brand name, rendered lowercase. Defaults to the app name. */
  name?: string;
  /** Sets the size, e.g. `text-xl` in the nav, `text-5xl` on a landing page. */
  className?: string;
}

export declare const Wordmark: React.ComponentType<WordmarkProps>;
