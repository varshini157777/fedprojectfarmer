import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center rounded-full bg-brand text-white text-sm font-semibold px-4 py-2 shadow-sm hover:bg-brand-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed'

const outlineBase =
  'inline-flex items-center justify-center rounded-full border border-brand text-brand bg-white text-sm font-semibold px-4 py-2 hover:bg-brand-light/70 transition-colors disabled:opacity-60 disabled:cursor-not-allowed'

const sizes = {
  sm: 'text-xs px-3 py-1.5',
  md: 'text-sm px-4 py-2',
}

export const GreenButton = ({
  as,
  to,
  children,
  variant = 'solid',
  size = 'md',
  className = '',
  ...props
}) => {
  const Component = as || (to ? Link : 'button')
  const baseClasses = variant === 'outline' ? outlineBase : base
  return (
    <Component to={to} className={`${baseClasses} ${sizes[size]} ${className}`} {...props}>
      {children}
    </Component>
  )
}
