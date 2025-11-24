import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

interface CommonInputProps
  extends Omit<
    React.DetailedHTMLProps<
      React.InputHTMLAttributes<HTMLInputElement>,
      HTMLInputElement
    >,
    "onChange"
  > {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  debounce?: number;
  width?: number | string;
  classes?: {
    container?: string;
    input?: string;
    label?: string;
  };
}

const CommonInput: React.FC<CommonInputProps> = ({
  label,
  value,
  onChange,
  placeholder,
  error,
  className,
  debounce = 0,
  width,
  classes = {},
  ...props
}) => {
  const [internalValue, setInternalValue] = useState(value);

  useEffect(() => {
    setInternalValue(value);
  }, [value]);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (internalValue !== value) {
        onChange(internalValue);
      }
    }, debounce);

    return () => clearTimeout(handler);
  }, [internalValue, onChange, value, debounce]);

  return (
    <div
      className={twMerge(
        "w-full flex flex-col gap-1 min-w-40",
        classes.container
      )}
      style={{
        width,
      }}
    >
      <div
        className={twMerge(
          "text-sm text-nowrap font-semibold text-gray-700",
          classes.label
        )}
      >
        {label}
      </div>

      <div
        className={twMerge(
          `relative flex items-center rounded-xl border px-3 py-2 w-full
          bg-white transition-all shadow-sm focus-within:shadow-md focus-within:border-indigo-300`,
          error
            ? "border-red-400 focus-within:border-red-500"
            : "border-gray-300 hover:border-indigo-400"
        )}
      >
        <input
          className={twMerge(
            "w-full outline-none bg-transparent",
            props.type === "number" ? "text-right" : "text-left",
            classes.input
          )}
          value={internalValue}
          onChange={(e) => setInternalValue(e.target.value)}
          placeholder={placeholder}
          {...props}
        />

        {/* Glow animation indicator */}
        <span className="absolute inset-0 rounded-xl pointer-events-none opacity-0 focus-within:opacity-100 transition-opacity duration-300 shadow-[0_0_12px_rgba(99,102,241,0.3)]" />
      </div>

      <p
        className={twMerge(
          "text-xs text-red-500 w-full text-wrap font-medium min-h-6 transition-opacity",
          !!error ? "opacity-100" : "opacity-0"
        )}
      >
        {error}
      </p>
    </div>
  );
};

export default CommonInput;
