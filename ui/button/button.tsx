import { cn } from "../../utils/cn"

interface ButtonProps {
  variant?: "primary" | "secondary" | "outline"
  size?: "sm" | "md" | "lg"
  href?: string
  target?: string
  rel?: string
  type?: "button" | "submit" | "reset"
  className?: string
  children?: React.ReactNode
}

const baseStyles =
  "inline-flex items-center justify-center font-medium rounded-full border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2"

const variants = {
  primary:
    "border-primary-700 bg-primary-700 text-white hover:bg-primary-800 hover:border-primary-800 focus:ring-primary-500",
  secondary:
    "border-secondary-700 bg-secondary-700 text-white hover:bg-secondary-800 hover:border-secondary-800 focus:ring-secondary-500",
  outline:
    "border-primary-700 text-primary-700 hover:bg-primary-700 hover:text-white focus:ring-primary-500",
}

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
}

export default function Button({
  variant = "primary",
  size = "md",
  href,
  target,
  rel,
  type = "button",
  className,
  children,
}: ButtonProps) {
  const classes = cn(baseStyles, variants[variant], sizes[size], className)

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes}>
      {children}
    </button>
  )
}
