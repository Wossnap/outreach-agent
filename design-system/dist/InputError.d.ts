export interface InputErrorProps {
    /** One message or several; nothing renders when empty. */
    messages?: string | string[];
    className?: string;
}
/** Validation messages under a field, in brick. */
export declare function InputError({ messages, className }: InputErrorProps): import("react").JSX.Element | null;
