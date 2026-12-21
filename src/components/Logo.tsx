import { Link } from 'react-router-dom'

interface LogoProps {
  className?: string
  onClick?: () => void
}

export default function Logo({ className = '', onClick }: LogoProps) {
  return (
    <Link
      to="/"
      className={`logo ${className}`.trim()}
      aria-label="Hein’s Kitchen — home"
      onClick={onClick}
    >
      <img
        src="/images/logo@3x.png"
        alt=""
        width={142}
        height={74}
        className="logo__img"
      />
    </Link>
  )
}
