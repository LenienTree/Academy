import React from 'react';
import { connection } from 'next/server';
import { createClient } from '@/lib/supabase/server';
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

export default async function AdminRootLayout({ children }: { children: React.ReactNode }) {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // If on login page or not authenticated yet, render just the clean page
  if (!user) {
    return <>{children}</>;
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
      <AdminWorkspaceShell userEmail={user.email}>{children}</AdminWorkspaceShell>
    </DraftProvider>
  );
}
