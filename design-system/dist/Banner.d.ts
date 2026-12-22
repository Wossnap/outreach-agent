import type { HTMLAttributes } from 'react';
export interface BannerProps extends HTMLAttributes<HTMLDivElement> {
    /** info = sand panel with hairline (flashes, notes); warn = gold border; danger = brick border and text. */
    tone?: 'info' | 'warn' | 'danger';
}
/** A flash or callout panel on the sand band. Copy is plain sentences; no icons, no emoji. */
export declare function Banner({ tone, className, ...rest }: BannerProps): import("react").JSX.Element;
