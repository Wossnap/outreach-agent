import type { HTMLAttributes } from 'react';
export interface PillProps extends HTMLAttributes<HTMLSpanElement> {
    /**
     * The meaning, not the colour.
     * good = solid navy (ok, valid, healthy, sent, active);
     * warn = gold outline (risky, pending, paused);
     * danger = brick outline (invalid, bounced, failed, critical);
     * neutral = sand fill (unknown, not checked, plain counts, tags).
     */
    tone?: 'good' | 'warn' | 'danger' | 'neutral';
}
/** A status pill: uppercase 11px label with +8% tracking, full radius. Also used for tags and count badges. */
export declare function Pill({ tone, className, ...rest }: PillProps): import("react").JSX.Element;
