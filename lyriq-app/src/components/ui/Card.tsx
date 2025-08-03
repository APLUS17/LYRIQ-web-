import type { HTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import { ANIMATION } from '../../styles/tokens';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'sm' | 'md' | 'lg';
  hoverable?: boolean;
  children: React.ReactNode;
}

export const Card = ({
  variant = 'default',
  padding = 'md',
  hoverable = false,
  children,
  className = '',
  ...props
}: CardProps) => {
  
  const baseClasses = `
    rounded-2xl
    transition-all duration-200
  `.trim();

  const variantClasses = {
    default: `
      bg-white border border-gray-100
      shadow-sm
    `,
    elevated: `
      bg-white
      shadow-md hover:shadow-lg
    `,
    outlined: `
      bg-white border-2 border-gray-200
    `
  };

  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6', 
    lg: 'p-8'
  };

  const hoverClasses = hoverable ? `
    hover:shadow-lg hover:-translate-y-1
    cursor-pointer
  ` : '';

  const classes = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${paddingClasses[padding]}
    ${hoverClasses}
    ${className}
  `.replace(/\s+/g, ' ').trim();

  const CardComponent = hoverable ? motion.div : 'div';
  const motionProps = hoverable ? {
    whileHover: { y: -4 },
    transition: { duration: parseFloat(ANIMATION.normal) / 1000 }
  } : {};

  return (
    <CardComponent
      className={classes}
      {...motionProps}
      {...(props as any)}
    >
      {children}
    </CardComponent>
  );
};