import Navbar from '@/components/Navbar/Navbar';
import Hero from '@/components/Hero/Hero';
import TrustedBy from '@/components/TrustedBy/TrustedBy';
import Solutions from '@/components/Solutions/Solutions';
import CloudBanking from '@/components/CloudBanking/CloudBanking';
import Features from '@/components/Features/Features';
import CTABanner from '@/components/CTABanner/CTABanner';
import Marquee from '@/components/Marquee/Marquee';
import DigitalBanking from '@/components/DigitalBanking/DigitalBanking';
import Blog from '@/components/Blog/Blog';
import CaseStudies from '@/components/CaseStudies/CaseStudies';
import Footer from '@/components/Footer/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Solutions />
        <CloudBanking />
        <Features />
        <CTABanner watermark="CB7" companyName="CB7" />
        <Marquee />
        <DigitalBanking />
        <Blog />
        <CaseStudies />
        <CTABanner watermark="" companyName="CB7" flat />
      </main>
      <Footer />
    </>
  );
}
