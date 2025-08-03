import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import { TOUCH_TARGETS } from '../../styles/tokens';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  helperText,
  fullWidth = false,
  className = '',
  ...props
}, ref) => {
  
  const inputClasses = `
    block px-4 py-3 
    min-h-[${TOUCH_TARGETS.minimum}]
    text-base text-gray-900
    bg-white border rounded-lg
    placeholder-gray-500
    focus:outline-none focus:ring-2 focus:ring-offset-1
    transition-all duration-200
    ${fullWidth ? 'w-full' : ''}
    ${error 
      ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
      : 'border-gray-300 focus:border-accentBlue focus:ring-accentBlue'
    }
    ${className}
  `.replace(/\s+/g, ' ').trim();

  return (
    <div className={fullWidth ? 'w-full' : ''}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      
      <input
        ref={ref}
        className={inputClasses}
        {...props}
      />
      
      {error && (
        <p className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
      
      {helperText && !error && (
        <p className="mt-2 text-sm text-gray-500">
          {helperText}
        </p>
      )}
    </div>
  );
});