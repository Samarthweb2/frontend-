export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  const baseClasses =
    'font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-gradient-to-r from-cyber-500 to-primary text-white hover:shadow-neon hover:from-cyber-600 focus:ring-cyber-500',
    secondary: 'bg-slate-700 text-white border border-slate-600 hover:bg-slate-600 hover:border-cyber-500 focus:ring-cyber-500',
    accent: 'bg-neon-green text-slate-950 font-semibold hover:shadow-lg hover:shadow-neon-green/50 focus:ring-neon-green',
    danger: 'bg-red-600 text-white hover:bg-red-700 hover:shadow-lg focus:ring-red-500',
    outline: 'border-2 border-cyber-500 text-cyber-500 hover:bg-cyber-500/10 hover:shadow-neon focus:ring-cyber-500',
    ghost: 'text-gray-400 hover:text-white hover:bg-white/5 focus:ring-cyber-500',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-7 py-3.5 text-lg',
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
