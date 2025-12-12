'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: 'Dashboard', icon: '📊' },
  { href: '/profiles', label: 'Writer Profiles', icon: '👤' },
  { href: '/generators', label: 'Generators', icon: '⚙️' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:block w-48 lg:w-64 flex-shrink-0 bg-white border-r border-gray-200 min-h-screen p-4">
      <div className="mb-8">
        <h1 className="text-lg lg:text-xl font-bold text-gray-800">Blog Writer</h1>
        <p className="text-xs lg:text-sm text-gray-500">Config Manager</p>
      </div>

      <nav className="space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== '/' && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2 lg:gap-3 px-2 lg:px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span>{item.icon}</span>
              <span className="font-medium text-sm lg:text-base">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 pt-8 border-t border-gray-200">
        <p className="text-xs text-gray-400 px-2 lg:px-3">
          Use <code className="bg-gray-100 px-1 rounded">/write-blog</code> in Claude Code to generate blogs
        </p>
      </div>
    </aside>
  );
}
