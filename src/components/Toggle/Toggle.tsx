import './Toggle.scss'

export interface ToggleOption<T extends string> {
  label: string
  value: T
}

interface Props<T extends string> {
  options: ToggleOption<T>[]
  value: T
  onChange: (option: T) => void
  className?: string
  ariaLabel?: string
}

const Toggle = <T extends string>({ options, value, onChange, className, ariaLabel }: Props<T>) => {
  return (
    <div
      className={`toggle${className ? ` ${className}` : ''}`}
      role="radiogroup"
      aria-label={ariaLabel}
    >
      {options.map((option) => {
        const isActive = option.value === value

        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            className={isActive ? 'toggle__option toggle__option--active' : 'toggle__option'}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export default Toggle
