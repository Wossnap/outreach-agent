import type { AnchorHTMLAttributes, ReactNode } from 'react';
export interface NavLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    /** The current page gets a navy underline and ink text. */
    active?: boolean;
    /** A count shown as a small navy pill after the label, e.g. pending approvals. */
    badge?: ReactNode;
}
/** Top-bar navigation link. Sits in a 64px-tall bar on a white surface with a hairline under it. */
export declare function NavLink({ active, badge, className, children, ...rest }: NavLinkProps): import("react").JSX.Element;
