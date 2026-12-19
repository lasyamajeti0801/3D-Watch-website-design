import { useRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { useMediaQuery, useReducedMotion } from '../../hooks/useMediaPreferences';

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  strength?: number;
}

export function MagneticButton({
  children,
  variant = 'primary',
  strength = 0.22,
  className = '',
  onMouseMove,
  onMouseLeave,
  ...rest
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseMove?.(e);
    if (!canHover || reducedMotion || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    btnRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    onMouseLeave?.(e);
    if (btnRef.current) {
      btnRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-3 overflow-hidden transition-all duration-300 ease-out text-xs uppercase tracking-[0.22em] font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary:
      'px-7 py-3.5 bg-[#D4AF78] text-[#050505] hover:bg-[#F5F0E8] border border-[#D4AF78]',
    secondary:
      'px-7 py-3.5 bg-transparent text-[#F5F0E8] border border-[#D4AF78]/45 hover:border-[#D4AF78] hover:text-[#D4AF78]',
    ghost:
      'px-4 py-2 bg-transparent text-[#F5F0E8]/85 hover:text-[#D4AF78]',
  }[variant];

  return (
    <button
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${baseStyles} ${variantStyles} ${className}`}
      {...rest}
    >
      <span className="relative z-10 inline-flex items-center gap-2.5 transition-transform duration-300 group-hover:-translate-y-px">
        {children}
      </span>
    </button>
  );
}
