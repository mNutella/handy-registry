import { cn } from "../../utils/cn"

interface CardProps {
  title?: string
  description?: string
  image?: string
  imageAlt?: string
  href?: string
  className?: string
  children?: React.ReactNode
}

export default function Card({
  title,
  description,
  image,
  imageAlt = "",
  href,
  className,
  children,
}: CardProps) {
  const content = (
    <>
      {image && (
        <div className="aspect-video overflow-hidden">
          <img
            src={image}
            alt={imageAlt}
            aria-hidden={imageAlt === "" ? "true" : undefined}
            role={imageAlt === "" ? "presentation" : undefined}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-6">
        {title && (
          <h3 className="text-xl font-semibold text-secondary-900 mb-2">
            {title}
          </h3>
        )}
        {description && <p className="text-secondary-600">{description}</p>}
        {children}
      </div>
    </>
  )

  if (href) {
    return (
      <a
        href={href}
        className={cn(
          "card-soft block overflow-hidden",
          "cursor-pointer",
          className,
        )}
      >
        {content}
      </a>
    )
  }

  return (
    <div className={cn("card-soft block overflow-hidden", className)}>
      {content}
    </div>
  )
}
