import type { ReactNode } from "react"

import { BrandLogo } from "@/components/brand-logo"

import { MobileNav } from "./mobile-nav"
import { ThemeToggle } from "./theme-toggle"

/**
 * Top bar of the signed-in area. The theme button and `actions` (e.g. the user menu)
 * go on the right.
 */
export function AppHeader({ actions }: { actions?: ReactNode }) {
  return (
    <header className="sticky top-0 z-20 h-16 border-b bg-card">
      <div className="mx-auto flex h-full max-w-[1100px] items-center gap-2 px-4 sm:px-6">
        <MobileNav />
        {/* On large screens the logo is in the sidebar. */}
        <BrandLogo className="lg:hidden" />
        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
          {actions}
        </div>
      </div>
    </header>
  )
}
