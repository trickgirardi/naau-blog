import clsx from 'clsx'
import React from 'react'

import { brand } from '@/config/brand'

interface Props {
  className?: string
  /** Mantidos por compatibilidade com o template; o logo agora é texto + SVG inline. */
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

/**
 * Marca Naau: símbolo simples em SVG inline (sem requisição) + nome em texto.
 * Usa `currentColor` no texto e o token `--primary` no símbolo, então segue o tema.
 */
export const Logo = ({ className }: Props) => {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-2 text-xl font-semibold tracking-tight leading-none',
        className,
      )}
    >
      <svg
        aria-hidden="true"
        className="h-6 w-6 text-primary"
        fill="none"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect fill="currentColor" height="24" rx="7" width="24" />
        <path
          d="M7 17V7l10 10V7"
          stroke="var(--primary-foreground)"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.25"
        />
      </svg>
      <span>{brand.name}</span>
    </span>
  )
}
