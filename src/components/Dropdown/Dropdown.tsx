import { useState } from 'react'

import StyledButton from '@components/StyledButton/StyledButton'
import DropdownList from '@components/Dropdown/components/DropdownList/DropdownList'
import DropdownItem from '@components/Dropdown/components/DropdownItem/DropdownItem'
import ChevronDown from '@icons/chevron-down'

import './Dropdown.scss'

export interface DropdownOption {
  label: string
  value: string
}

interface Props {
  label: string
  options: DropdownOption[]
  onSelect?: (option: DropdownOption) => void
}

const Dropdown = ({ label, options, onSelect }: Props) => {
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState<DropdownOption | null>(null)

  const handleSelect = (option: DropdownOption) => {
    setSelected(option)
    setIsOpen(false)
    onSelect?.(option)
  }

  return (
    <div className="dropdown">
      <StyledButton style="secondary" onClick={() => setIsOpen((prev) => !prev)}>
        <span className="dropdown__text">
          {selected ? selected.label : label}
          <ChevronDown
            className={`dropdown__icon${isOpen ? ' dropdown__icon--open' : ''}`}
            aria-hidden="true"
          />
        </span>
      </StyledButton>

      {isOpen && (
        <DropdownList>
          {options.map((option) => (
            <DropdownItem
              key={option.value}
              onClick={() => handleSelect(option)}
              selected={selected?.value === option.value}
            >
              {option.label}
            </DropdownItem>
          ))}
        </DropdownList>
      )}
    </div>
  )
}

export default Dropdown
