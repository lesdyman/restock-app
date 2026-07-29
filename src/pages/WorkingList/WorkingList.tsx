import { useState } from 'react'
import Search from '@components/Search/Search'
import Dropdown from '@components/Dropdown/Dropdown'
import type { DropdownOption } from '@app-types/DropdownOption'

import './WorkingList.scss'

const options: DropdownOption[] = [
  { label: 'All Categories', value: 'all' },
  { label: 'Electronics', value: 'electronics' },
  { label: 'Groceries', value: 'groceries' },
  { label: 'Apparel', value: 'apparel' },
]

const WorkingList = () => {
  const [selectedCategory, setSelectedCategory] = useState<DropdownOption | null>(null)

  return (
    <section>
      <header className="wl-header">
        <div className="wl-header__text">
          <h2 className="wl-header__heading">Working List</h2>
          <p className="wl-header__description">
            Review and manage low stock inventory across all categories.
          </p>
        </div>

        <div className="wl-header__search">
          <Search />

          <div className="wl-header__divider" />

          <div className="wl-header__search-dropdown">
            <Dropdown
              label="All Categories"
              options={options}
              selected={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </div>
        </div>
      </header>
    </section>
  )
}

export default WorkingList
