"use client";

import { useFormStatus } from "react-dom";
import { Button, type ButtonProps } from "@/components/ui/button";

export function SubmitButton({
  children,
  pendingText,
  ...rest
}: Omit<ButtonProps, "children"> & { children: React.ReactNode; pendingText?: string }) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending || rest.disabled} {...rest}>
      {pending ? (pendingText ?? "Saving...") : children}
    </Button>
  );
}
