import { HeroSection } from '@/components/landing/HeroSection';
import { ForumFeed } from '@/components/landing/ForumFeed';
import { CommunityGallery } from '@/components/landing/CommunityGallery';
import { LinksSection } from '@/components/landing/LinksSection';
import { DonateSection } from '@/components/landing/DonateSection';
import { ContactSection } from '@/components/landing/ContactSection';
import { ForumSectionErrorBoundary } from '@/components/ErrorBoundary';
import { getDiscourseData } from '@/lib/discourse';

export default async function HomePage() {
  // Fetch all Discourse data once (topics + images from single API call)
  const discourseData = await getDiscourseData(8, 12);

  return (
    <div>
      <HeroSection />
      <ForumSectionErrorBoundary>
        <ForumFeed topics={discourseData?.topics} />
        <CommunityGallery images={discourseData?.images} />
      </ForumSectionErrorBoundary>
      <LinksSection />
      <DonateSection />
      <ContactSection />
    </div>
  );
}
