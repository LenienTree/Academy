'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { AdminSidebar } from './AdminSidebar';
import { LivePreviewPane } from './LivePreviewPane';
import { PublishProgressModal } from './PublishProgressModal';
import { ADMIN_NAV_ITEMS } from '@/lib/admin/navigation';
import { useDraft } from '@/context/DraftContext';

interface AdminWorkspaceShellProps {
  children: React.ReactNode;
  userEmail?: string;
}

export function AdminWorkspaceShell({ children, userEmail }: AdminWorkspaceShellProps) {
  const pathname = usePathname();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [previewOn, setPreviewOn] = useState(true);
  const { isDirty, isPublishing, publishStatus, discardDraft, publishLive } = useDraft();

  // Skip shell chrome on the /admin/login route
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  const isBusy = isPublishing || publishStatus === 'saving' || publishStatus === 'purging_cache';
  const activeNav =
    ADMIN_NAV_ITEMS.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`)) ||
    ADMIN_NAV_ITEMS[0];
  const showPreview = previewOn && !activeNav.hidePreview;

  return (
    <>
      <PublishProgressModal />
      <div className="h-screen w-full overflow-hidden flex bg-[#F5EFE3] text-[#19181D]">
        {/* Persistent Left Sidebar */}
        <AdminSidebar
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
          userEmail={userEmail}
        />

        {/* Right Main Area: Top Action Bar + Split Content */}
        <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
          {/* Top Utility Header */}
          <header className="h-14 flex-none bg-[#F5EFE3] border-b border-[#19181D]/20 px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                className="lg:hidden px-2.5 py-1.5 border border-[#19181D] text-xs font-sans font-semibold"
                aria-label="Open menu"
              >
                ☰ Menu
              </button>

              <div className="truncate">
                <div className="flex items-center gap-2 text-xs font-mono text-[#5D5B62]">
                  <span>Admin</span>
                  <span>/</span>
                  <span className="text-[#19181D] font-semibold">{activeNav.label}</span>
                </div>
              </div>
            </div>

            {/* Right Controls: Toggle Live Preview, Discard, Publish */}
            <div className="flex items-center gap-2 sm:gap-3 flex-none">
              {!activeNav.hidePreview && (
                <button
                  type="button"
                  onClick={() => setPreviewOn((prev) => !prev)}
                  className={`px-3 py-1.5 text-xs font-sans font-semibold border transition-colors ${
                    showPreview
                      ? 'bg-[#19181D] text-[#F5EFE3] border-[#19181D]'
                      : 'bg-white text-[#19181D] border-[#19181D]/40 hover:border-[#19181D]'
                  }`}
                >
                  {showPreview ? 'Hide Preview' : 'Show Live Preview'}
                </button>
              )}

              {isDirty && !isBusy && (
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Discard all unpublished draft changes?')) discardDraft();
                  }}
                  className="hidden sm:inline-block px-3 py-1.5 text-xs font-sans font-semibold text-[#5D5B62] hover:text-[#19181D] border border-[#19181D]/30"
                >
                  Discard
                </button>
              )}

              <button
                type="button"
                onClick={() => publishLive()}
                disabled={!isDirty || isBusy}
                className="px-4 py-1.5 bg-[#FE6500] text-[#19181D] font-sans font-semibold text-xs border border-[#19181D] shadow-[2px_2px_0px_#19181D] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform disabled:opacity-40 disabled:hover:translate-x-0 disabled:hover:translate-y-0 inline-flex items-center gap-2"
              >
                {isBusy ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-[#19181D] border-t-transparent rounded-full animate-spin" />
                    <span>Publishing...</span>
                  </>
                ) : (
                  <span>Publish Live 🚀</span>
                )}
              </button>
            </div>
          </header>

          {/* Main Workspace Split: Active Route Editor + Optional Live Preview */}
          <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
            <main
              className={`h-full overflow-y-auto p-6 sm:p-8 ${
                showPreview
                  ? 'w-full md:w-[46%] lg:w-[44%] border-r border-[#19181D]/20'
                  : 'w-full max-w-4xl mx-auto'
              }`}
            >
              {children}
            </main>

            {showPreview && <LivePreviewPane />}
          </div>
        </div>
      </div>
    </>
  );
}
