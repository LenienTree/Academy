import LandingExperience from "@/components/home/LandingExperience";
import { ArticlesSection } from "@/components/sections/ArticlesSection";
import { JsonLd } from "@/components/common/JsonLd";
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
import { getPricing } from "@/lib/pricingStore";
import { SITE_DATA } from "@/lib/site";

export default async function HomePage() {
  await connection();
  // Fetch from Supabase with safe internal fallbacks
  const [siteConfig, events, testimonials, stateHeads, speakers, judges, roomMentors, pricing] =
    await Promise.all([
      getSiteConfig(),
      getEvents(),
      getTestimonials(),
      getStateHeads(),
      getSpeakers(),
      getJudges(),
      getRoomMentors(),
      getPricing(),
    ]);

  return (
    <>
      <LandingExperience
        pricing={pricing}
        siteConfig={siteConfig}
        events={events}
        testimonials={testimonials}
        stateHeads={stateHeads}
        speakers={speakers}
        judges={judges}
        roomMentors={roomMentors}
        articlesSection={<ArticlesSection />}
      />
      <JsonLd data={SITE_DATA} />
    </>
  );
}
