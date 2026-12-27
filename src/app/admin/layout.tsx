import React from 'react';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { canEditSite, getSignedInEmail } from '@/lib/admin/access';
import { logout } from '@/app/admin/actions';
import {
  getSiteConfig,
  getEvents,
  getTestimonials,
  getStateHeads,
  getSpeakers,
  getJudges,
  getRoomCards,
  getRoomMentors,
  getAdminCourses,
  getAdminBatches,
} from '@/lib/data';
import { DraftProvider } from '@/context/DraftContext';
import { AdminWorkspaceShell } from '@/components/admin/AdminWorkspaceShell';
import { publishAcademyContent } from '@/app/admin/actions/publish';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin | Lenienttree Academy',
  robots: { index: false },
};

export default async function AdminRootLayout({ children }: { children: React.ReactNode }) {
  await connection();
  const email = await getSignedInEmail();

  // If on login page or not authenticated yet, render just the clean page
  if (!email) {
    return <>{children}</>;
  }

  if (!canEditSite(email)) {
    return (
      <main className="min-h-screen grid place-content-center justify-items-center gap-4 p-6 text-center">
        <h1 className="text-3xl">This account is not an admin.</h1>
        <p>You are signed in as {email}.</p>
        <form action={logout}>
          <button type="submit" className="btn">
            Sign out
          </button>
        </form>
      </main>
    );
  }

  const [siteConfig, events, testimonials, stateHeads, speakers, judges, roomCards, roomMentors, courses, batches] =
    await Promise.all([
      getSiteConfig(),
      getEvents(),
      getTestimonials(),
      getStateHeads(),
      getSpeakers(),
      getJudges(),
      getRoomCards(),
      getRoomMentors(),
      getAdminCourses(),
      getAdminBatches(),
    ]);

  return (
    <DraftProvider
      initialConfig={siteConfig}
      initialEvents={events}
      initialTestimonials={testimonials}
      initialStateHeads={stateHeads}
      initialSpeakers={speakers}
      initialJudges={judges}
      initialRoomCards={roomCards}
      initialRoomMentors={roomMentors}
      initialCourses={courses}
      initialBatches={batches}
      onPublish={publishAcademyContent}
    >
      <AdminWorkspaceShell userEmail={email}>{children}</AdminWorkspaceShell>
    </DraftProvider>
  );
}
