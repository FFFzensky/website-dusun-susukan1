import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'onDark' | 'danger'
export type ButtonSize = 'md' | 'sm'

const variantClass: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-fg-on-accent hover:brightness-110',
  secondary: 'bg-glass border border-line text-fg hover:bg-subtle',
  onDark: 'bg-glass-dark border border-line-glass-dark text-fg-on-dark hover:bg-white/25',
  danger: 'bg-danger-soft text-fg-danger hover:brightness-95',
}

const sizeClass: Record<ButtonSize, string> = {
  md: 'px-6 py-3 text-body font-semibold [&_svg]:size-[18px]',
  sm: 'px-4 py-2 text-body-sm font-medium [&_svg]:size-4',
}

export function buttonClass(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) {
  return cn(
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-full whitespace-nowrap transition',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-line-brand disabled:opacity-50',
    variantClass[variant],
    sizeClass[size],
    className,
  )
}

type Common = { variant?: ButtonVariant; size?: ButtonSize; icon?: ReactNode; children?: ReactNode }

/** Tombol pil. Primary = aksi utama. Secondary = aksi kedua di latar terang. On Dark = di atas hero/panel gelap. Danger = hapus. */
export function Button({ variant, size, icon, children, className, ...rest }: Common & ComponentProps<'button'>) {
  return (
    <button className={buttonClass(variant, size, className)} {...rest}>
      {children}
      {icon}
    </button>
  )
}

export function ButtonLink({
  variant,
  size,
  icon,
  children,
  className,
  to,
  ...rest
}: Common & ComponentProps<typeof Link>) {
  return (
    <Link to={to} className={buttonClass(variant, size, className)} {...rest}>
      {children}
      {icon}
    </Link>
  )
}

export function ButtonA({ variant, size, icon, children, className, ...rest }: Common & ComponentProps<'a'>) {
  return (
    <a className={buttonClass(variant, size, className)} {...rest}>
      {children}
      {icon}
    </a>
  )
}

const iconBtnClass: Record<'glass' | 'onDark' | 'accent' | 'danger', string> = {
  glass: 'bg-glass border border-line text-fg hover:bg-subtle',
  onDark: 'bg-glass-dark border border-line-glass-dark text-fg-on-dark',
  accent: 'bg-accent text-fg-on-accent hover:brightness-110',
  danger: 'bg-danger-soft text-icon-danger hover:brightness-95',
}

/** Tombol ikon bulat 40px: edit, hapus, notifikasi, menu. */
export function IconButton({
  tone = 'glass',
  className,
  children,
  ...rest
}: { tone?: keyof typeof iconBtnClass } & ComponentProps<'button'>) {
  return (
    <button
      className={cn(
        'inline-flex size-10 shrink-0 items-center justify-center rounded-full transition [&_svg]:size-[18px]',
        iconBtnClass[tone],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
