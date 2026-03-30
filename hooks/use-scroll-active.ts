import { useEffect } from "react"

/**
 * Scrolls the element matching `activeSelector` into the center of its
 * scrollable container on mount.
 */
export function useScrollActiveIntoView(
  containerId: string,
  activeSelector: string,
) {
  useEffect(() => {
    const container = document.getElementById(containerId)
    const active = container?.querySelector<HTMLElement>(activeSelector)
    if (container && active) {
      active.scrollIntoView({
        behavior: "instant",
        inline: "center",
        block: "nearest",
      })
    }
  }, [containerId, activeSelector])
}
