import { forwardRef } from 'react'

const Input = forwardRef(
  (
    {
      label,
      type = 'text',
      placeholder,
      error,
      value,
      onChange,
      disabled = false,
      className = '',
      ...props
    },
    ref
  ) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-semibold text-gray-300 mb-2.5 uppercase tracking-wide">
            {label}
          </label>
        )}
        <input
          ref={ref}
          type={type}
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder={placeholder}
          className={`
            w-full px-4 py-3 rounded-lg
            border-2 border-slate-700 bg-slate-800/50 backdrop-blur-xs
            text-white placeholder-gray-500
            focus:outline-none focus:border-cyber-500 focus:ring-2 focus:ring-cyber-500/30
            transition-all duration-300
            hover:border-slate-600
            disabled:opacity-50 disabled:cursor-not-allowed
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/30' : ''}
            ${className}
          `}
          {...props}
        />
        {error && <p className="text-red-400 text-sm mt-1.5 font-medium">{error}</p>}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
