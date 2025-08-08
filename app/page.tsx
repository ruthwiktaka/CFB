import HeroSection from '@/components/HeroSection';
import AboutPreview from '@/components/AboutPreview';
import GalleryPreview from '@/components/GalleryPreview';
import FAQPreview from '@/components/FAQPreview';
import BannerModal from '@/components/BannerModal';

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <AboutPreview />
      <GalleryPreview />
      <FAQPreview />
      <BannerModal />
    </div>
  );
}