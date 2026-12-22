import type { SelectHTMLAttributes } from 'react';
export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
}
/** Native select styled like TextInput. Pass `<option>` children. */
export declare function Select({ className, ...rest }: SelectProps): import("react").JSX.Element;
