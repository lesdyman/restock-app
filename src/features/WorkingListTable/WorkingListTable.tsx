import type { Product } from '@app-types/Product'
import LoadingSpinner from '@components/LoadingSpinner/LoadingSpinner'

import WorkingListTableRow from './components/WorkingListRow/WorkingListRow'

import './WorkingListTable.scss'

interface Props {
  isLoading: boolean
  data: Product[]
}

const columns = ['Image', 'Name', 'Brand', 'Category', 'Unit Price', 'In Stock']

const WorkingListTable: React.FC<Props> = ({ isLoading, data }) => {
  return (
    <div className="wl-table">
      <ul className="wl-table__columns">
        {columns.map((column) => (
          <li className="wl-table__columns-column" key={column}>
            {column === 'Image' ? <span className="visually-hidden">{column}</span> : column}
          </li>
        ))}
      </ul>

      {isLoading ? (
        <div className="wl-table__loading">
          <LoadingSpinner />
        </div>
      ) : (
        <ul className="wl-table__rows">
          {data.map((item) => (
            <WorkingListTableRow key={item.id} product={item} />
          ))}
        </ul>
      )}
    </div>
  )
}

export default WorkingListTable
