import Nav from '@/components/nav/Nav';
import Hero from '@/components/hero/Hero';
import Ticker from '@/components/ticker/Ticker';
import WhatWeDo from '@/components/services/WhatWeDo';
import ClientNeeds from '@/components/services/ClientNeeds';
import BrandMomentum from '@/components/marketing/BrandMomentum';
import HomepageWork from '@/components/work/HomepageWork';
import WhySociofy from '@/components/about/WhySociofy';
import AdditionalWork from '@/components/work/AdditionalWork';
import InstagramSection from '@/components/instagram/InstagramSection';
import ContactSection from '@/components/contact/ContactSection';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import Footer from '@/components/footer/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <WhatWeDo />
        <ClientNeeds />
        <BrandMomentum />
        <HomepageWork />
        <WhySociofy />
        <AdditionalWork />
        <InstagramSection />
        <ContactSection />
      </main>
      <WhatsAppButton />
      <Footer />
    </>
  );
}
