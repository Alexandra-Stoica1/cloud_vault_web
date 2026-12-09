import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

import { FormField } from "./form-field"

export type SelectOption = {
  value: string
  label: string
}

type SelectFieldProps = Omit<ComponentProps<"select">, "name" | "children"> & {
  name: string
  label: string
  options: SelectOption[]
  error?: string
  hint?: string
}

/** A labelled native select with its validation message; the form posts its value. */
export function SelectField({
  name,
  label,
  options,
  error,
  hint,
  id = name,
  required,
  className,
  ...selectProps
}: SelectFieldProps) {
  return (
    <FormField
      id={id}
      label={label}
      error={error}
      hint={hint}
      required={required}
    >
      {(control) => (
        <select
          name={name}
          required={required}
          className={cn(
            "h-10 w-full min-w-0 rounded-lg border border-input bg-card px-2.5 text-base transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30",
            className
          )}
          {...control}
          {...selectProps}
        >
          {options.map(({ value, label: optionLabel }) => (
            <option key={value} value={value}>
              {optionLabel}
            </option>
          ))}
        </select>
      )}
    </FormField>
  )
}
