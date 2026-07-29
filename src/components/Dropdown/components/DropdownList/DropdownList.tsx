import './DropdownList.scss'

interface Props {
  children?: React.ReactNode
}

const DropdownList = ({ children }: Props) => {
  return <ul className="dropdown-list">{children}</ul>
}

export default DropdownList
