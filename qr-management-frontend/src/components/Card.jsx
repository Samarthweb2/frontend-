export default function Card({
  children,
  className = '',
  header,
  footer,
  hoverable = false,
  variant = 'default',
}) {
  const variants = {
    default: 'bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800',
    glass: 'bg-white/5 backdrop-blur-md border border-white/10',
    elevated: 'bg-slate-900 shadow-neon border border-cyan-500/30',
  }

  return (
    <div
      className={`
        ${variants[variant]} rounded-2xl
        ${hoverable ? 'hover:border-cyber-500 hover:shadow-glow transition-all duration-300 cursor-pointer' : 'transition-all duration-300'}
        ${className}
      `}
    >
      {header && (
        <div className="px-6 py-4 border-b border-slate-700">
          {typeof header === 'string' ? (
            <h3 className="text-lg font-display font-semibold text-white">
              {header}
            </h3>
          ) : (
            header
          )}
        </div>
      )}

      <div className="px-6 py-4">{children}</div>

      {footer && (
        <div className="px-6 py-4 border-t border-slate-700 bg-slate-900/50 rounded-b-2xl">
          {footer}
        </div>
      )}
    </div>
  )
}

