import Dropdown from '@components/Dropdown/Dropdown'
import Pagination from '@components/Pagination/Pagination'
import Search from '@components/Search/Search'
import WorkingListTable from '@components/WorkingListTable/WorkingListTable'

import useProductList from '../../hooks/useProductList/useProductList'
import useWorkingListFilters from '../../hooks/useWorkingListFilters/useWorkingListFilters'

import './WorkingList.scss'

const PAGE_SIZE = 30

const WorkingList = () => {
  const {
    search,
    category,
    page,
    searchInput,
    setSearchInput,
    categoryOptions,
    selectedCategory,
    setCategory,
    setPage,
  } = useWorkingListFilters()

  const { data, isLoading } = useProductList({
    search,
    category,
    page,
    limit: PAGE_SIZE,
  })

  const products = data?.products ?? []
  const totalPages = Math.max(1, Math.ceil((data?.total ?? 0) / PAGE_SIZE))

  const lowStockCount = products.filter(
    (product) => product.availabilityStatus === 'Low Stock',
  ).length

  return (
    <section className="wl">
      <header className="wl-header">
        <div className="wl-header__text">
          <h2 className="wl-header__heading">Working List</h2>
          <p className="wl-header__description">
            Review and manage low stock inventory across all categories.
          </p>
        </div>
        <div className="wl-header__counter">
          <span className="wl-header__counter-label">
            Items running out on page: {lowStockCount}
          </span>
        </div>
      </header>

      <div className="wl-toolbar">
        <Search value={searchInput} onChange={setSearchInput} />

        <div className="wl-toolbar__divider" />

        <div className="wl-toolbar__dropdown">
          <Dropdown
            label="All Categories"
            options={categoryOptions}
            selected={selectedCategory}
            onSelect={setCategory}
          />
        </div>
      </div>

      <WorkingListTable isLoading={isLoading} data={products} />

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </section>
  )
}

export default WorkingList
