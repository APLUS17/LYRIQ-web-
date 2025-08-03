import { forwardRef, useEffect } from 'react';
import type { TextareaHTMLAttributes } from 'react';
import { TOUCH_TARGETS } from '../../styles/tokens';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  autoResize?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({
  label,
  error,
  helperText,
  fullWidth = false,
  autoResize = false,
  className = '',
  onChange,
  ...props
}, ref) => {
  
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (autoResize) {
      const textarea = e.target;
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
    onChange?.(e);
  };

  useEffect(() => {
    if (autoResize && ref && typeof ref !== 'function' && ref.current) {
      const textarea = ref.current;
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [autoResize, ref]);

  const textareaClasses = `
    block px-4 py-3 
    min-h-[${TOUCH_TARGETS.minimum}]
    text-base text-gray-900
    bg-white border rounded-lg
    placeholder-gray-500
    focus:outline-none focus:ring-2 focus:ring-offset-1
    transition-all duration-200
    resize-none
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
      
      <textarea
        ref={ref}
        className={textareaClasses}
        onChange={handleChange}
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