
import type { ReactNode } from "react"
import { Link } from "react-router"

type ButtonProps = {
  children: ReactNode
  small?: boolean
  to?: string
  onClick?: () => void
  disabled?: boolean
}

function getButtonClass(
  variant: "primary" | "secondary",
  small: boolean
) {
  return [
    "lean-button",
    `lean-button--${variant}`,
    small ? "lean-button--small" : "",
  ]
    .filter(Boolean)
    .join(" ")
}

export function PrimaryButton({
  children,
  small = false,
  to,
  onClick,
  disabled = false,
}: ButtonProps) {
  const className = getButtonClass("primary", small)

  if (to && !disabled) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    )
  }

  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

export function SecondaryButton({
  children,
  small = false,
  to,
  onClick,
  disabled = false,
}: ButtonProps) {
  const className = getButtonClass("secondary", small)

  if (to && !disabled) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    )
  }

  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
