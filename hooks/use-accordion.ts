import { useState, useCallback, useId } from "react"

interface UseAccordionOptions {
  /** Open the first item by default */
  defaultOpen?: boolean
  /** Custom ID prefix for accessibility */
  idPrefix?: string
}

export function useAccordion(
  itemCount: number,
  options: UseAccordionOptions = {},
) {
  const { defaultOpen = true, idPrefix } = options
  const generatedId = useId()
  const baseId = idPrefix || generatedId

  const [expandedIndex, setExpandedIndex] = useState<number | null>(
    defaultOpen && itemCount > 0 ? 0 : null,
  )

  const toggle = useCallback((index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index))
  }, [])

  const isExpanded = useCallback(
    (index: number) => expandedIndex === index,
    [expandedIndex],
  )

  const getButtonProps = useCallback(
    (index: number) => ({
      id: `${baseId}-button-${index}`,
      "aria-expanded": expandedIndex === index,
      "aria-controls": `${baseId}-panel-${index}`,
      onClick: () => toggle(index),
    }),
    [baseId, expandedIndex, toggle],
  )

  const getPanelProps = useCallback(
    (index: number) => ({
      id: `${baseId}-panel-${index}`,
      role: "region" as const,
      "aria-labelledby": `${baseId}-button-${index}`,
      hidden: expandedIndex !== index,
    }),
    [baseId, expandedIndex],
  )

  return { expandedIndex, toggle, isExpanded, getButtonProps, getPanelProps }
}
