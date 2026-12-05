'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ADMIN_NAV_ITEMS, type AdminNavItem } from '@/lib/admin/navigation';

interface AdminSidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
  userEmail?: string;
}

export function AdminSidebar({ mobileOpen, onCloseMobile }: AdminSidebarProps) {
  const pathname = usePathname();

  const groups: AdminNavItem['group'][] = [
    'Landing Page Content',
    'People & Community',
    'Course Catalog',
    'Operations',
  ];

  const sidebarContent = (
    <aside className="w-64 h-full bg-[#19181D] text-[#F5EFE3] flex flex-col border-r border-[#19181D] select-none overflow-hidden">
      {/* Top Brand Header */}
      <div className="h-14 flex-none px-5 flex items-center justify-between border-b border-white/10">
        <Link href="/admin/hero" className="flex items-center gap-2.5" onClick={onCloseMobile}>
          <span className="w-7 h-7 bg-[#FE6500] text-[#19181D] font-bold text-sm flex items-center justify-center">
            L
          </span>
          <div className="leading-none">
            <span className="font-serif text-base block text-[#F5EFE3]">Lenienttree</span>
            <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#FE6500]">
              Admin Studio
            </span>
          </div>
        </Link>

        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden text-white/70 hover:text-white text-lg px-1"
          aria-label="Close sidebar"
        >
          ✕
        </button>
      </div>

      {/* Independently Scrollable Grouped Navigation Links */}
      <nav className="flex-1 min-h-0 overflow-y-auto p-3 space-y-5">
        {groups.map((groupName) => {
          const items = ADMIN_NAV_ITEMS.filter((item) => item.group === groupName);
          if (items.length === 0) return null;

          return (
            <div key={groupName} className="space-y-1">
              <p className="px-3 text-[10px] font-mono uppercase tracking-[0.16em] text-white/45 mb-1.5">
                {groupName}
              </p>
              {items.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={onCloseMobile}
                    className={`group flex items-center justify-between px-3 py-2.5 text-xs font-sans transition-all ${
                      isActive
                        ? 'bg-[#FE6500] text-[#19181D] font-semibold shadow-[2px_2px_0px_#F5EFE3]'
                        : 'text-[#F5EFE3]/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className="truncate">{item.label}</span>
                    {item.badge && (
                      <span className="px-1.5 py-0.5 text-[9px] font-mono bg-white/15 text-white">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>
    </aside>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <div className="hidden lg:block flex-none h-full">{sidebarContent}</div>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
