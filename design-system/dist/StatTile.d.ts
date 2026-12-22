import type { ReactNode } from 'react';
export interface StatTileProps {
    /** Uppercase caption above the number, e.g. "Sent". */
    label: string;
    /** The big number, already formatted. */
    value: ReactNode;
    /** One line of muted context under it, e.g. "12.5% of sent". */
    sub?: ReactNode;
    className?: string;
}
/** A dashboard stat: caps label, 3xl number, muted footnote, on a Card. */
export declare function StatTile({ label, value, sub, className }: StatTileProps): import("react").JSX.Element;
