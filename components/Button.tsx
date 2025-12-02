import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'whatsapp' | 'white';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  icon?: React.ReactNode;
  as?: 'button' | 'a';
  href?: string;
  target?: string;
  rel?: string;
  isLoading?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false, 
  icon, 
  className = '', 
  as = 'button',
  href,
  isLoading = false,
  disabled,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none";
  
  const variants = {
    primary: "bg-brand-600 text-white hover:bg-brand-700 focus:ring-brand-500 shadow-md",
    secondary: "bg-accent-500 text-white hover:bg-accent-600 focus:ring-accent-500 shadow-md",
    outline: "border-2 border-brand-600 text-brand-600 hover:bg-brand-50 focus:ring-brand-500",
    whatsapp: "bg-[#25D366] text-white hover:bg-[#128C7E] focus:ring-[#25D366] shadow-md",
    white: "bg-white text-brand-700 hover:bg-gray-100 focus:ring-white/50 shadow-md"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-8 py-3.5 text-lg",
  };

  const widthStyle = fullWidth ? "w-full" : "";
  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${widthStyle} ${className}`;

  if (as === 'a' && href && !disabled) {
    // Destructure 'type' out to prevent passing it to the anchor tag, which causes a React warning
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { type, ...anchorProps } = props;
    
    return (
      <a href={href} className={combinedClassName} {...(anchorProps as unknown as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {isLoading ? <Loader2 className="animate-spin mr-2 h-5 w-5" /> : (icon && <span className="mr-2">{icon}</span>)}
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClassName} disabled={disabled || isLoading} {...props}>
      {isLoading ? <Loader2 className="animate-spin mr-2 h-5 w-5" /> : (icon && <span className="mr-2">{icon}</span>)}
      {children}
    </button>
  );
};

export default Button;