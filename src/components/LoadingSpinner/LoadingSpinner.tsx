import './LoadingSpinner.scss'

interface Props {
  className?: string
  label?: string
}

const LoadingSpinner = ({ className, label = 'Loading...' }: Props) => {
  return (
    <span className={`loading-spinner${className ? ` ${className}` : ''}`} role="status">
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g fill="currentColor" stroke="currentColor" strokeWidth={15}>
          <circle r={20} cx={140} cy={60}>
            <animateTransform
              attributeName="transform"
              type="translate"
              calcMode="spline"
              dur="2"
              values="0 0;0 80;0 80;0 80;-80 80;"
              keySplines=".5 0 .5 1;.5 0 .5 1;.5 0 .5 1;.5 0 .5 1"
              repeatCount="indefinite"
            />
          </circle>
          <circle r={20} cx={60} cy={60}>
            <animateTransform
              attributeName="transform"
              type="translate"
              calcMode="spline"
              dur="2"
              values="0 0;0 0;80 0;80 0;80 0;"
              keySplines=".5 0 .5 1;.5 0 .5 1;.5 0 .5 1;.5 0 .5 1"
              repeatCount="indefinite"
            />
          </circle>
          <circle r={20} cx={60} cy={140}>
            <animateTransform
              attributeName="transform"
              type="translate"
              calcMode="spline"
              dur="2"
              values="0 0;0 0;0 0;0 -80;0 -80;"
              keySplines=".5 0 .5 1;.5 0 .5 1;.5 0 .5 1;.5 0 .5 1"
              repeatCount="indefinite"
            />
          </circle>
        </g>
      </svg>
      <span className="visually-hidden">{label}</span>
    </span>
  )
}

export default LoadingSpinner
