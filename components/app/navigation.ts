import { routes } from "@/lib/routes"
import {
  Coins,
  Gauge,
  HardDrive,
  Layers3,
  Settings,
  type LucideIcon,
} from "lucide-react"

export type NavItem = {
  label: string
  href: string
  icon: LucideIcon
}

/** Main navigation of the signed-in area, shared by the sidebar and the mobile menu. */
export const navigation: NavItem[] = [
  { label: "Home", href: routes.home, icon: Gauge },
  { label: "Buckets", href: routes.buckets, icon: HardDrive },
  { label: "Plans", href: routes.plans, icon: Layers3 },
  { label: "Points", href: routes.points, icon: Coins },
  { label: "Settings", href: routes.settings, icon: Settings },
]

/** The home link is active only on "/", the others also on their sub-pages. */
export function isActive(href: string, pathname: string) {
  if (href === routes.home) return pathname === href
  return pathname === href || pathname.startsWith(`${href}/`)
}
