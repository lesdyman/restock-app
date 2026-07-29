import './StyledButton.scss'

type button_style = 'primary' | 'secondary' | 'tertiary'

interface Props {
  style: button_style
  onClick?: () => void
  className?: string
  disabled?: boolean
  children?: React.ReactNode
}

const StyledButton: React.FC<Props> = ({ onClick, style, className, disabled, children }) => {
  return (
    <button
      className={`styled-button styled-button--${style}${className ? ` ${className}` : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="styled-button__content">{children}</span>
    </button>
  )
}

export default StyledButton
