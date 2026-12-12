interface ColorFieldProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    disabled: boolean;
}
export default function ColorField({
    label,
    value,
    onChange,
    disabled,
}: ColorFieldProps) {
    const validHex = /^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(value);
    return (
        <div className="flex flex-col gap-1 rounded-xl p-3 ">
            <label className="block text-xs font-medium text-ink-muted">{label}</label>
            <div className="flex gap-3">
                <input
                    type="color"
                    aria-label={label}
                    value={validHex ? value : "#000000"}
                    disabled={disabled}
                    onChange={(event) => onChange(event.target.value)}
                    className="h-8 cursor-pointer rounded-lg border-0 bg-transparent p-0 disabled:cursor-not-allowed"
                />
                <div className="min-w-0 flex-1">
                    <input
                        type="text"
                        value={value}
                        maxLength={7}
                        disabled={disabled}
                        onChange={(event) => onChange(event.target.value)}
                        className="w-full rounded-md border-border bg-transparent px-2 py-1.5 text-sm uppercase outline-none focus:border-primary "
                    />
                </div>
            </div>
        </div>
    )
}