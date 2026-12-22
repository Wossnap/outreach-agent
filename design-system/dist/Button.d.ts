import type { ButtonHTMLAttributes } from 'react';
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** primary = solid navy (one per view), secondary = ghost outline, danger = brick outline for destructive actions. */
    variant?: 'primary' | 'secondary' | 'danger';
    /** sm for toolbars and table rows. */
    size?: 'md' | 'sm';
}
/**
 * Sentence-case button, 6px radius, 240ms motion. Buttons are never uppercase.
 */
export declare function Button({ variant, size, className, type, ...rest }: ButtonProps): import("react").JSX.Element;
