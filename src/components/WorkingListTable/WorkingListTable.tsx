import './WorkingListTable.scss'
import WorkingListTableRow from '../WorkingListRow/WorkingListRow'
import type { Product } from '@app-types/Product'

interface Props {
  data: Product[]
}

const columns = ['Image', 'Name', 'Brand', 'Category', 'Unit Price', 'In Stock']

const WorkingListTable: React.FC<Props> = ({ data }) => {
  return (
    <div className="wl-table">
      <ul className="wl-table__columns">
        {columns.map((column) => (
          <li className="wl-table__columns-column" key={column}>
            {column === 'Image' ? <span className="visually-hidden">{column}</span> : column}
          </li>
        ))}
      </ul>

      <ul className="wl-table__rows">
        {data.map((item) => (
          <WorkingListTableRow key={item.id} product={item} />
        ))}
      </ul>
    </div>
  )
}

export default WorkingListTable
