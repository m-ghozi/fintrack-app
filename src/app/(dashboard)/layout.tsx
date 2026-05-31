import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { LayoutDashboard, ArrowLeftRight, Wallet, PieChart, Target } from 'lucide-react'
import { UserMenu } from '@/components/layout/UserMenu'

const navItems = [
  { href: '/dashboard',     label: 'Beranda',     icon: LayoutDashboard },
  { href: '/transactions',  label: 'Transaksi',   icon: ArrowLeftRight  },
  { href: '/accounts',      label: 'Akun',        icon: Wallet          },
  { href: '/budgets',       label: 'Budget',      icon: PieChart        },
  { href: '/goals',         label: 'Target',      icon: Target          },
]

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()
  if (!session) redirect('/login')

  return (
    <div className="min-h-screen bg-muted/30">
      {/* ── Desktop sidebar ── */}
      <aside className="hidden md:flex fixed inset-y-0 left-0 w-56 bg-background border-r flex-col z-30">
        {/* Brand */}
        <div className="h-14 flex items-center px-5 border-b">
          <span className="font-semibold text-base tracking-tight">FinTrack</span>
        </div>

        {/* Nav links */}
        <nav className="flex-1 py-4 px-2 space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          ))}
        </nav>

        {/* User menu at bottom */}
        <div className="p-3 border-t">
          <UserMenu user={session.user} />
        </div>
      </aside>

      {/* ── Main content ── */}
      <div className="md:pl-56">
        {/* Desktop topbar */}
        <header className="hidden md:flex h-14 items-center justify-end px-6 border-b bg-background sticky top-0 z-20">
          <UserMenu user={session.user} />
        </header>

        {/* Page content */}
        <main className="pb-20 md:pb-6 px-4 md:px-6 pt-4 md:pt-6 max-w-5xl mx-auto">
          {children}
        </main>
      </div>

      {/* ── Mobile bottom nav ── */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-background border-t z-30 flex">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex-1 flex flex-col items-center justify-center gap-1 py-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Icon className="h-5 w-5" />
            <span className="text-[10px] font-medium">{label}</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}