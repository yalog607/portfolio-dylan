import { useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type CommonProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type MagneticButtonProps = ButtonProps | AnchorProps;

export function MagneticButton(props: MagneticButtonProps) {
  const { children, className = '', strength = 0.22, ...rest } = props;
  const reducedMotion = useReducedMotion();
  const elRef = useRef<HTMLElement | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reducedMotion || !elRef.current) return;
    const rect = elRef.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    elRef.current.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!elRef.current) return;
    elRef.current.style.transform = 'translate3d(0px, 0px, 0)';
  };

  if ('href' in props && props.href !== undefined) {
    const { href, onMouseMove, onMouseLeave, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        ref={(node) => {
          elRef.current = node;
        }}
        href={href}
        onMouseMove={(e) => {
          handleMouseMove(e);
          onMouseMove?.(e);
        }}
        onMouseLeave={(e) => {
          handleMouseLeave();
          onMouseLeave?.(e);
        }}
        className={`inline-flex transition-transform duration-200 ease-out will-change-transform ${className}`}
        {...anchorRest}
      >
        {children}
      </a>
    );
  }

  const { type = 'button', onMouseMove, onMouseLeave, ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      ref={(node) => {
        elRef.current = node;
      }}
      type={type}
      onMouseMove={(e) => {
        handleMouseMove(e);
        onMouseMove?.(e);
      }}
      onMouseLeave={(e) => {
        handleMouseLeave();
        onMouseLeave?.(e);
      }}
      className={`inline-flex transition-transform duration-200 ease-out will-change-transform ${className}`}
      {...buttonRest}
    >
      {children}
    </button>
  );
}
