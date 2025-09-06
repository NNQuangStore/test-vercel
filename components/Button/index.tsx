'use client'
import clsx from 'clsx';
import React, { ButtonHTMLAttributes, useMemo } from 'react'
import IconForButton, { ITypeIconButton } from './icons';

type Props = {
  secondary?: boolean;
  children?: any;
  disabled?: boolean;
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'],
  icon?: ITypeIconButton,
  outline?: boolean;
  primary?: boolean;
  ghost?: boolean;
  danger?: boolean;
  success?: boolean;
  neutral?: boolean;
  purple?: boolean;
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
  stopPropagation?: boolean;
  fullWidth?: boolean;
  className?: string;
  classNameText?: string;
};
const containerClass = 'inline-flex items-center justify-center shrink-0 rounded-[4px] ';

const Button = ({ classNameText, className, children, secondary, danger, success, purple, neutral, disabled, type = 'button', icon, outline, primary, onClick = () => undefined, stopPropagation, ghost, fullWidth }: Props) => {
  const handleClick: ButtonHTMLAttributes<HTMLButtonElement>['onClick'] = (e) => {
    if (stopPropagation) {
      e.stopPropagation();
    };
    onClick(e);
  };


  // CONTAINER STYLES
  const cssContainer = useMemo(() => {
    const addonStyles = [
      (!!icon && !!children) ? 'gap-1' : '',
      (!!icon && !children) ? 'w-[40px] h-[40px]' : 'h-[48px] py-[6px] px-[10px]',
      fullWidth ? 'w-full' : '',
      className,
    ];

    if (purple) {
      return clsx(
        containerClass, 'bg-other-1',
        'hover:bg-other-1-hover',
        !disabled && 'active:outline-none active:bg-other-1-hover active:shadow-btn-purple',
        'disabled:bg-other-1 disabled:opacity-50',
        ...addonStyles,
      );
    }

    if (neutral) {
      return clsx(
        containerClass, 'bg-neutral-5',
        'hover:bg-dark-neutral-1-text-600',
        !disabled && 'active:outline-none active:bg-dark-neutral-1-text-600 active:shadow-btn-secondary',
        'disabled:bg-neutral-5 disabled:opacity-50',
        ...addonStyles,
      );
    }

    if (success) {
      return clsx(
        containerClass, 'bg-success-5',
        'hover:bg-success-5-hover',
        !disabled && 'active:outline-none active:bg-success-5-hover active:shadow-btn-secondary',
        'disabled:bg-success-5 disabled:opacity-50',
        ...addonStyles,
      );
    }

    if (danger) {
      return clsx(
        containerClass, 'bg-error-5',
        'hover:bg-error-4',
        !disabled && 'active:outline-none active:bg-error-4 active:shadow-btn-danger',
        'disabled:bg-error-5 disabled:opacity-50',
        ...addonStyles,
      );
    }

    if (ghost) {
      return clsx(
        containerClass, 'bg-transparent',
        'hover:bg-primary-bg-2',
        !disabled && 'active:outline-none active:bg-primary-bg-2 active:shadow-btn-secondary',
        'disabled:bg-transparent disabled:opacity-50',
        ...addonStyles,
      );
    }

    if (secondary) {
      if (outline) return clsx(
        containerClass, 'bg-neutral-1',
        'border border-solid border-secondary-3',
        'hover:bg-success-5',
        !disabled && 'active:outline-none active:bg-success-5 active:shadow-btn-secondary',
        'disabled:bg-neutral-1 disabled:opacity-50',
        ...addonStyles,
      );

      return clsx(
        containerClass, 'bg-secondary-2',
        'hover:bg-secondary-3',
        !disabled && 'active:outline-none active:bg-secondary-3 active:shadow-btn-secondary',
        'disabled:bg-secondary-2 disabled:opacity-50',
        ...addonStyles,
      );
    }

    if (primary) {
      if (outline) return clsx(
        containerClass, 'bg-neutral-1',
        'border border-solid border-primary-5',
        'hover:bg-primary-bg-2',
        !disabled && 'active:outline-none active:bg-primary-bg-2 active:shadow-btn-secondary',
        'disabled:bg-neutral-1 disabled:opacity-50',
        ...addonStyles,
      );

      return clsx(
        containerClass, 'bg-primary-5',
        'hover:bg-primary-active',
        !disabled && 'active:outline-none active:bg-primary-active active:shadow-btn-secondary',
        'disabled:bg-primary-5 disabled:opacity-50',
        ...addonStyles,
      )
    }

    if (outline) {
      return clsx(
        containerClass, 'bg-neutral-1',
        'border border-solid border-primary-5',
        'hover:bg-primary-bg-2',
        !disabled && 'active:outline-none active:bg-primary-bg-2 active:shadow-btn-secondary',
        'disabled:bg-neutral-1 disabled:opacity-50',
        ...addonStyles,
      );
    }

    return clsx(
      containerClass, 'bg-neutral-8',
      'hover:bg-text-4',
      !disabled && 'active:outline-none active:bg-text-4 active:shadow-btn-secondary',
      'disabled:bg-neutral-8 disabled:opacity-50',
      ...addonStyles,
    );
  }, [icon, children, fullWidth, purple, neutral, success, danger, ghost, secondary, primary, outline, disabled, className]);

  // TEXT STYLES
  const cssText = useMemo(() => {
    const defaultStyle = 'text-[16px] font-semibold leading-[22px] ' + (classNameText || '');

    if (secondary) {
      if (outline) return clsx(defaultStyle, 'text-secondary-3');

      return clsx(defaultStyle, 'text-neutral-1');
    }

    if (purple) {
      return clsx(defaultStyle, 'text-other-2');
    }

    if (neutral) {
      return clsx(defaultStyle, 'text-neutral-7');
    }

    if (success) {
      return clsx(defaultStyle, 'text-success-1');
    }

    if (danger) {
      return clsx(defaultStyle, 'text-error-1');
    }

    if (ghost) {
      return clsx(defaultStyle, 'text-secondary-3');
    }

    if (primary) {
      if (outline) return clsx(defaultStyle, 'text-primary-5');

      return clsx(defaultStyle, 'text-neutral-1');
    }


    if (outline) return clsx(defaultStyle, 'text-primary-5');
    return clsx(defaultStyle, 'text-neutral-1');
  }, [secondary, danger, outline, primary, ghost, success, neutral, purple, classNameText]);


  // ICON STYLES
  const IconComponent = useMemo(() => {
    if (!icon) return null;
    if (ghost) {
      return <IconForButton ghost type={icon as any} />;
    }
    if (purple) {
      return <IconForButton purple type={icon as any} />;
    }
    if (neutral) {
      return <IconForButton neutral type={icon as any} />;
    }
    if (success) {
      return <IconForButton success type={icon as any} />;
    }
    if (danger) {
      return <IconForButton danger type={icon as any} />;
    }
    if (secondary) {
      if (outline) return <IconForButton secondary outline type={icon as any} />;
      return <IconForButton secondary type={icon as any} />;
    }
    if (primary) {
      if (outline) return <IconForButton outline type={icon as any} />;
      return <IconForButton primary type={icon as any} />;
    }

    if (outline) {
      return <IconForButton outline type={icon as any} />;
    }
    return <IconForButton type={icon as any} />;
  }, [icon, danger, ghost, primary, secondary, outline, success, neutral, purple]);


  return (
    <button className={cssContainer}
      type={type}
      disabled={disabled}
      onClick={handleClick}
      style={disabled ? { opacity: 0.5 } : {}}
    >
      {IconComponent}
      <span className={cssText}>{children}</span>
    </button>
  )
}

export default Button;
