import Search from '@components/Search/Search'
import './WorkingList.scss'
import StyledButton from '@components/StyledButton/StyledButton'
import ChevronUp from '@icons/chevron-up'

const WorkingList = () => {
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
            <StyledButton style="secondary" onClick={() => console.log('Add Item Clicked')}>
              <span className="wl-header__search-dropdown-text">
                All Categories
                <ChevronUp className="wl-header__dropdown-icon" aria-hidden="true" />
              </span>
            </StyledButton>
          </div>
        </div>
      </header>
    </section>
  )
}

export default WorkingList
