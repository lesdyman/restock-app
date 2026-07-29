import StyledButton from '@components/StyledButton/StyledButton'

import './Pagination.scss'

interface Props {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

const Pagination = ({ page, totalPages, onPageChange }: Props) => {
  return (
    <div className="pagination">
      <StyledButton
        style="secondary"
        className="pagination__button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Previous
      </StyledButton>

      <span className="pagination__label">
        Page {page} of {totalPages}
      </span>

      <StyledButton
        style="secondary"
        className="pagination__button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </StyledButton>
    </div>
  )
}

export default Pagination
