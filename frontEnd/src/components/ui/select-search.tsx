"use client"

import * as React from "react"

type SelectSearchOption = {
  value: string
  label: string
}

type SelectSearchProps = {
  options: SelectSearchOption[]
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  className?: string
  searchPlaceholder?: string
}

export default function SelectSearch({
  options,
  value,
  onChange,
  placeholder = "Select option",
  className = "",
  searchPlaceholder = "Search...",
}: SelectSearchProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const containerRef = React.useRef<HTMLDivElement | null>(null)

  const selectedOption = options.find((option) => option.value === value)

  const filteredOptions = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) return options

    return options.filter((option) =>
      option.label.toLowerCase().includes(normalizedQuery)
    )
  }, [options, query])

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="flex h-9 w-full items-center justify-between rounded-md border border-gray-100 bg-white px-3 py-2 text-sm text-left text-gray-900"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className={selectedOption ? "text-gray-900" : "text-gray-400"}>
          {selectedOption?.label ?? placeholder}
        </span>
        <span className="text-gray-400">▾</span>
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-2 w-full rounded-md border border-gray-200 bg-white shadow-lg">
          <div className="border-b border-gray-100 p-2">
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={searchPlaceholder}
              className="h-9 w-full rounded-md border border-gray-100 px-3 text-sm outline-none"
            />
          </div>
          <ul role="listbox" className="max-h-56 overflow-y-auto py-1">
            {filteredOptions.length === 0 ? (
              <li className="px-3 py-2 text-sm text-gray-500">No passengers found.</li>
            ) : (
              filteredOptions.map((option) => (
                <li key={option.value}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange?.(option.value)
                      setIsOpen(false)
                      setQuery("")
                    }}
                    className={`flex w-full items-center justify-between px-3 py-2 text-sm text-left hover:bg-gray-50 ${
                      option.value === value ? "bg-gray-50 text-gray-900" : "text-gray-700"
                    }`}
                  >
                    <span>{option.label}</span>
                    {option.value === value ? <span className="text-blue-600">✓</span> : null}
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  )
}