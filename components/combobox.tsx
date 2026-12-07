import { useState } from "react"
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "./ui/combobox"
import { Spinner } from "./ui/spinner"

type CustomComboboxProps<T> = {
  items: T[]
  value: string | null
  onValueChange?: (item: T | null) => void
  onSearch: (text: string) => void
  getId: (item: T) => string
  getLabel: (item: T) => string
  renderItem?: (item: T) => React.ReactNode
  initialSelected: T | null
  isLoading?: boolean
  placeholder?: string
  invalid?: boolean
  onBlur?: () => void
}
export default function CustomCombobox<T>({
  items,
  placeholder,
  initialSelected,
  onValueChange,
  onSearch,
  getId,
  getLabel,
  isLoading,
  renderItem,
  invalid,
  onBlur
}: CustomComboboxProps<T>) {
  const [selected, setSelected] = useState<T | null>(initialSelected)

  return (
    <Combobox
      items={items}
      value={selected}
      isItemEqualToValue={(a, b) => getId(a) === getId(b)}
      itemToStringLabel={getLabel}
      filter={null}
      onValueChange={(v) => {
        const next = v ?? null
        setSelected(next)
        onValueChange?.(next)
      }}
      onInputValueChange={(text, details) => {
        if (details.reason === "input-change") onSearch(text)
      }}
    >
      <ComboboxInput
        placeholder={placeholder}
        className="w-full h-12"
        aria-invalid={invalid}
        onBlur={onBlur}
      />
      <ComboboxContent>
        {isLoading ?
          <div className="p-3 flex justify-center items-center w-full">
            <Spinner />
          </div>
          :
          <>
            <ComboboxEmpty>Data not found.</ComboboxEmpty>
            <ComboboxList>
              {(i: T) => (
                <ComboboxItem key={getId(i)} value={i}>
                  {renderItem ? renderItem(i) : getLabel(i)}
                </ComboboxItem>
              )}
            </ComboboxList>
          </>
        }
      </ComboboxContent>
    </Combobox>
  )
}
