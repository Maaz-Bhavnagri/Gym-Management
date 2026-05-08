import React from "react"
import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"

interface PageHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description?: string
  actions?: React.ReactNode
  showSeparator?: boolean
}

export function PageHeader({ 
  title, 
  description, 
  actions, 
  className,
  showSeparator = true,
  ...props 
}: PageHeaderProps) {
  return (
    <div className={cn("space-y-4", className)} {...props}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        {actions && (
          <div className="flex items-center gap-2">
            {actions}
          </div>
        )}
      </div>
      {showSeparator && <Separator className="my-4" />}
    </div>
  )
}
