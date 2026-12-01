import * as React from 'react'
import { cn } from '../../lib/cn'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leadingIcon?: React.ReactNode
  trailingIcon?: React.ReactNode
  isInvalid?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, leadingIcon, trailingIcon, isInvalid, ...props }, ref) => {
  return (
    <div className={cn('relative flex items-center', leadingIcon && 'pl-3', trailingIcon && 'pr-3')}>      
      {leadingIcon && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{leadingIcon}</span>}
      <input
        type={type}
        aria-invalid={isInvalid || undefined}
        className={cn(
          'peer w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40 focus:border-ring transition',
          leadingIcon && 'pl-9',
          trailingIcon && 'pr-9',
          isInvalid && 'border-destructive focus:border-destructive focus:ring-destructive/40',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        ref={ref}
        {...props}
      />
      {trailingIcon && <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">{trailingIcon}</span>}
    </div>
  )
})
Input.displayName = 'Input'

export default Input
