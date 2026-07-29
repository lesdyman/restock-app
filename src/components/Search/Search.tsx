import SearchIcon from '@icons/search'

import './Search.scss'

const Search = () => {
  return (
    <div className="search">
      <SearchIcon className="search__icon" />
      <input className="search__input" type="text" placeholder="Search by name..." />
    </div>
  )
}

export default Search
