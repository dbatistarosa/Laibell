import { UserButton, currentUser } from '@clerk/nextjs';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Sparkles, Home, Zap, Plus, BarChart3, Palette, Video, Folder, User, CreditCard, TrendingUp } from 'lucide-react';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await currentUser();
  if (!user) redirect('/');

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-200 bg-white">
        <div className="flex items-center gap-2 border-b border-slate-200 px-6 py-4">
          <Sparkles className="h-6 w-6 text-primary-500" />
          <span className="font-bold text-slate-900">Laibell</span>
        </div>

        <nav className="space-y-2 px-3 py-6">
          {[
            { href: '/dashboard', label: 'Dashboard', icon: Home },
            { href: '/dashboard/create', label: 'Create', icon: Plus },
            { href: '/dashboard/editor', label: 'Editor', icon: Palette },
            { href: '/dashboard/avatars', label: 'Avatars', icon: User },
            { href: '/dashboard/videos', label: 'Videos', icon: Video },
            { href: '/dashboard/projects', label: 'Projects', icon: Folder },
            { href: '/dashboard/discover', label: 'Discover', icon: BarChart3 },
            { href: '/dashboard/history', label: 'History', icon: BarChart3 },
            { href: '/dashboard/sell', label: 'Sell', icon: TrendingUp },
            { href: '/dashboard/billing', label: 'Billing', icon: CreditCard },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 w-64 border-t border-slate-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <UserButton />
              <span className="text-sm font-medium text-slate-900">{user.firstName}</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
