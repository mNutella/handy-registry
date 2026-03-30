import { cn } from "../../utils/cn"

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  variant?: "light" | "dark"
}

export default function Textarea({
  variant = "light",
  className,
  ...props
}: TextareaProps) {
  return (
    <textarea
      className={cn(
        variant === "light" ? "textarea-light" : "textarea-dark",
        className,
      )}
      {...props}
    />
  )
}
