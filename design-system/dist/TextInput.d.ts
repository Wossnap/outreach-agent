import type { InputHTMLAttributes } from 'react';
export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
}
/** Text, email, password, date or search input on a white surface with a taupe border and navy focus ring. */
export declare function TextInput({ className, type, ...rest }: TextInputProps): import("react").JSX.Element;
