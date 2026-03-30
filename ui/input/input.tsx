import { cn } from "../../utils/cn"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: "light" | "dark"
}

export default function Input({
  variant = "light",
  className,
  ...props
}: InputProps) {
  return (
    <input
      className={cn(
        variant === "light" ? "input-light" : "input-dark",
        className,
      )}
      {...props}
    />
  )
}
