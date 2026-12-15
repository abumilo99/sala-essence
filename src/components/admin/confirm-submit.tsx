"use client";

import { Button, type ButtonProps } from "@/components/ui/button";

/** Submit button that asks for confirmation before a destructive action. */
export function ConfirmSubmit({
  message,
  children,
  ...rest
}: Omit<ButtonProps, "children" | "type"> & { message: string; children: React.ReactNode }) {
  return (
    <Button
      type="submit"
      onClick={(event) => {
        if (!window.confirm(message)) event.preventDefault();
      }}
      {...rest}
    >
      {children}
    </Button>
  );
}
