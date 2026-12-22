import type { HTMLAttributes, ReactNode } from 'react';
export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    /** Optional title row, sans 16px semibold. */
    title?: ReactNode;
    /** Something on the right of the title row, e.g. an action link or a Button size="sm". */
    action?: ReactNode;
    /** Padding on the body. Tables and lists that manage their own padding use `none`. */
    padding?: 'md' | 'lg' | 'none';
}
/** A white card on cream: 10px radius, 1px hairline, never a shadow. */
export declare function Card({ title, action, padding, className, children, ...rest }: CardProps): import("react").JSX.Element;
