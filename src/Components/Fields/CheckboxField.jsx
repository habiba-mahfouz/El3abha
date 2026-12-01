import { useId } from "react";
import { FieldError } from "./FormField.jsx";

export default function CheckboxField({ checked, onChange, error, className = "", children }) {
  const id = useId();

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="flex cursor-pointer items-center gap-[8px] text-[14px] text-[#17243B]"
      >
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="size-[16px] accent-[#2563EB]"
        />
        {children}
      </label>
      {error && <FieldError>{error}</FieldError>}
    </div>
  );
}