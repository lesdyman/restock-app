import SearchIcon from '@icons/search'

import './Search.scss'

interface Props {
  value: string
  onChange: (value: string) => void
}

const Search = ({ value, onChange }: Props) => {
  return (
    <div className="search">
      <SearchIcon className="search__icon" aria-hidden="true" />
      <input
        className="search__input"
        type="text"
        placeholder="Search by name..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}

export default Search
