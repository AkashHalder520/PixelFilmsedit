'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';

const navItems = [
  { href: '/admin/pages/home', label: 'Home', icon: '🏠' },
  { href: '/admin/pages/services', label: 'Services', icon: '⚙️' },
  { href: '/admin/pages/portfolio', label: 'Portfolio', icon: '🎬' },
  { href: '/admin/pages/careers', label: 'Careers', icon: '💼' },
  { href: '/admin/pages/about', label: 'About Us', icon: '📖' },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-zinc-800 border-r border-zinc-700 min-h-screen p-6 fixed left-0 top-0">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-white">Pixel Films</h1>
        <p className="text-zinc-400 text-sm">Admin Panel</p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-purple-600 text-white'
                  : 'text-zinc-300 hover:bg-zinc-700 hover:text-white'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-6 left-6 right-6">
        <button
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-zinc-700 text-zinc-300 rounded-lg hover:bg-zinc-600 hover:text-white transition-all"
        >
          <span>🚪</span>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
