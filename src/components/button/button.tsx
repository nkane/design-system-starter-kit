import type { VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { buttonVariants } from "./button-variants";

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Show a spinner, mark the button busy and block clicks. */
    loading?: boolean;
    /** Icon before the label. */
    leadingIcon?: ReactNode;
    /** Icon after the label. */
    trailingIcon?: ReactNode;
  };

export function Button({
  variant,
  size,
  loading = false,
  leadingIcon,
  trailingIcon,
  disabled,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <Loader2 aria-hidden className="size-4 animate-spin" />
      ) : (
        leadingIcon && <span aria-hidden className="contents">{leadingIcon}</span>
      )}
      {children}
      {!loading && trailingIcon && <span aria-hidden className="contents">{trailingIcon}</span>}
    </button>
  );
}
