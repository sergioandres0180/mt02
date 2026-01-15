import * as React from "react"
import { cn } from "@/lib/utils"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
    size?: 'sm' | 'md' | 'lg' | 'xl'
    isLoading?: boolean
    href?: string
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', isLoading, children, href, ...props }, ref) => {

        const baseStyles = "inline-flex items-center justify-center rounded-full font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 active:scale-95 duration-200"

        const variants = {
            primary: "bg-orange-500 text-white hover:bg-orange-600 shadow-lg hover:shadow-orange-500/25 border border-transparent",
            secondary: "bg-orange-100 text-orange-900 hover:bg-orange-200 border border-transparent",
            outline: "border-2 border-orange-500 text-orange-600 hover:bg-orange-50",
            ghost: "hover:bg-orange-50 text-orange-600",
        }

        const sizes = {
            sm: "h-9 px-4 text-sm",
            md: "h-11 px-6 text-base",
            lg: "h-14 px-8 text-lg",
            xl: "h-16 px-10 text-xl font-bold",
        }

        if (href) {
            return (
                <a
                    href={href}
                    className={cn(baseStyles, variants[variant], sizes[size], className)}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                // Type casting ref here is safe because we know what we are doing, but technically incorrect for HTMLButtonElement ref.
                // However, for this simple landing page, we likely only need ref for buttons or animations. 
                // If we really need ref on link, we should change the forwardRef type.
                // For now, we'll just ignore the ref on the anchor to prevent type mismatch, or cast it if needed.
                >
                    {isLoading ? "Cargando..." : children}
                </a>
            )
        }

        return (
            <button
                className={cn(baseStyles, variants[variant], sizes[size], className)}
                ref={ref}
                {...props}
            >
                {isLoading ? "Cargando..." : children}
            </button>
        )
    }
)
Button.displayName = "Button"

export { Button }
