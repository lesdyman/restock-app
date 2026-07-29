import './DropdownItem.scss'

interface Props {
  onClick?: () => void
  children?: React.ReactNode
  selected?: boolean
}

const DropdownItem: React.FC<Props> = ({ onClick, children, selected }) => {
  return (
    <li className="dropdown-item">
      <button
        type="button"
        className={`dropdown-item__button${selected ? ' dropdown-item__button--selected' : ''}`}
        onClick={onClick}
      >
        {children}
      </button>
    </li>
  )
}

export default DropdownItem
