import { forwardRef } from 'react';
import type { ButtonHTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { TOUCH_TARGETS, ANIMATION } from '../../styles/tokens';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  loading?: boolean;
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary',
  size = 'md', 
  fullWidth = false,
  loading = false,
  disabled,
  children,
  className = '',
  ...props
}, ref) => {
  
  const baseClasses = `
    inline-flex items-center justify-center
    font-semibold rounded-xl
    transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
    ${fullWidth ? 'w-full' : ''}
  `.trim();

  const variantClasses = {
    primary: `
      bg-accentBlue text-white
      hover:bg-blue-600 active:bg-blue-700
      focus:ring-accentBlue
      shadow-md hover:shadow-lg
    `,
    secondary: `
      bg-gray-100 text-gray-900
      hover:bg-gray-200 active:bg-gray-300
      focus:ring-gray-500
    `,
    outline: `
      border-2 border-accentBlue text-accentBlue bg-transparent
      hover:bg-accentBlue hover:text-white
      focus:ring-accentBlue
    `,
    ghost: `
      text-gray-700 bg-transparent
      hover:bg-gray-100 active:bg-gray-200
      focus:ring-gray-500
    `
  };

  const sizeClasses = {
    sm: `px-3 py-2 text-sm min-h-[${TOUCH_TARGETS.minimum}]`,
    md: `px-4 py-3 text-base min-h-[${TOUCH_TARGETS.minimum}]`,
    lg: `px-6 py-4 text-lg min-h-[${TOUCH_TARGETS.comfortable}]`
  };

  const classes = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${className}
  `.replace(/\s+/g, ' ').trim();

  return (
    <motion.button
      ref={ref}
      className={classes}
      disabled={disabled || loading}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: parseFloat(ANIMATION.fast) / 1000 }}
      {...(props as any)}
    >
      {loading ? (
        <div className="flex items-center">
          <div className="animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent mr-2" />
          Loading...
        </div>
      ) : (
        children
      )}
    </motion.button>
  );
});