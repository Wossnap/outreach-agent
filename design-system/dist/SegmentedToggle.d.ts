export interface SegmentedToggleOption {
    value: string;
    label: string;
}
export interface SegmentedToggleProps {
    options: SegmentedToggleOption[];
    /** The selected option's value. */
    value: string;
    onChange?: (value: string) => void;
    className?: string;
}
/** A row of mutually exclusive choices, e.g. a date window. The selected one is solid navy. */
export declare function SegmentedToggle({ options, value, onChange, className }: SegmentedToggleProps): import("react").JSX.Element;
