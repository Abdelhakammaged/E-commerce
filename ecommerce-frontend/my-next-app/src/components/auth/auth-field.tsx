import type { InputHTMLAttributes, Ref } from "react";

type AuthFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string;
  ref?: Ref<HTMLInputElement>;
};

// Figma shows placeholder-only fields, so the label is screen-reader only.
export function AuthField({ id, label, error, ...input }: AuthFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        className="h-[52px] w-full rounded-[2px] border border-[#C2C5E1] bg-white px-4 font-body text-[16px] text-[#151875] outline-none placeholder:text-[#9096B2] focus:border-[#7E33E0] focus:ring-2 focus:ring-[#7E33E0]/25 aria-invalid:border-red-500"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...input}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 font-body text-sm text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
