import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  selected?: boolean
}

export default function Card({ children, className = '', onClick, selected = false }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-surface-light dark:bg-surface-dark border-2 rounded-2xl p-6 transition-all duration-200
        ${selected ? 'border-accent shadow-lg shadow-accent/10' : 'border-border-light dark:border-border-dark'}
        ${onClick ? 'cursor-pointer active:scale-95' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  )
}
