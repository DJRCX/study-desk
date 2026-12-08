import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-[13px] font-medium leading-[18px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "rounded-[var(--radius-lg)] bg-primary text-primary-foreground hover:opacity-90",
        secondary:
          "rounded-[var(--radius-lg)] border border-[#dedede] bg-control text-foreground bevel-control hover:bg-control/80 dark:border-border",
        ghost:
          "rounded-[var(--radius-md)] hover:bg-control hover:text-foreground",
        outline:
          "rounded-[var(--radius-lg)] border border-border bg-card text-foreground bevel-soft hover:bg-muted",
      },
      size: {
        default: "h-[38px] px-4 py-2",
        sm: "h-8 rounded-[var(--radius-md)] px-3 text-xs",
        icon: "size-9 rounded-[var(--radius-md)]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, size, className }))} {...props} />
  )
}
