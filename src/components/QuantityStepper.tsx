import { Minus, Plus } from 'lucide-react'

interface QuantityStepperProps {
  value: number
  onChange: (next: number) => void
  min?: number
  max?: number
  variant?: 'circles' | 'box'
  size?: 'md' | 'sm'
  label?: string
}

export default function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  variant = 'circles',
  size = 'md',
  label = 'Quantity',
}: QuantityStepperProps) {
  const decrease = () => onChange(Math.max(min, value - 1))
  const increase = () => onChange(Math.min(max, value + 1))

  return (
    <div
      className={`stepper stepper--${variant} stepper--${size}`}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        className="stepper__btn"
        onClick={decrease}
        disabled={value <= min}
        aria-label={`Decrease ${label.toLowerCase()}`}
      >
        <Minus size={variant === 'circles' ? 18 : 15} strokeWidth={2.4} aria-hidden="true" />
      </button>
      <span className="stepper__value" aria-live="polite" aria-atomic="true">
        {value}
      </span>
      <button
        type="button"
        className="stepper__btn"
        onClick={increase}
        disabled={value >= max}
        aria-label={`Increase ${label.toLowerCase()}`}
      >
        <Plus size={variant === 'circles' ? 18 : 15} strokeWidth={2.4} aria-hidden="true" />
      </button>
    </div>
  )
}
