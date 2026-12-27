import LandingExperience from "@/components/home/LandingExperience";
import { connection } from "next/server";
import {
  getSiteConfig,
  getEvents,
  getTestimonials,
  getStateHeads,
  getSpeakers,
  getJudges,
  getRoomMentors,
} from "@/lib/data";
import { SITE_DATA } from "@/lib/site";

export default async function HomePage() {
  await connection();
  // Fetch from Supabase with safe internal fallbacks
  const [siteConfig, events, testimonials, stateHeads, speakers, judges, roomMentors] =
    await Promise.all([
      getSiteConfig(),
      getEvents(),
      getTestimonials(),
      getStateHeads(),
      getSpeakers(),
      getJudges(),
      getRoomMentors(),
    ]);

  return (
    <>
      <LandingExperience
        siteConfig={siteConfig}
        events={events}
        testimonials={testimonials}
        stateHeads={stateHeads}
        speakers={speakers}
        judges={judges}
        roomMentors={roomMentors}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_DATA) }}
      />
    </>
  );
}
