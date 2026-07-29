import { useState } from 'react'
import type { DropdownOption } from '@app-types/DropdownOption'

import StyledButton from '@components/StyledButton/StyledButton'
import DropdownList from '@components/Dropdown/components/DropdownList/DropdownList'
import DropdownItem from '@components/Dropdown/components/DropdownItem/DropdownItem'
import ChevronDown from '@icons/chevron-down'

import './Dropdown.scss'

interface Props {
  label: string
  options: DropdownOption[]
  selected: DropdownOption | null
  onSelect: (option: DropdownOption) => void
}

const Dropdown = ({ label, options, selected, onSelect }: Props) => {
  const [isOpen, setIsOpen] = useState(false)

  const handleSelect = (option: DropdownOption) => {
    onSelect(option)
    setIsOpen(false)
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
