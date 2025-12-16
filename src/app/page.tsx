import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/landing/Hero';
import { Problems } from '@/components/landing/Problems';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { Pricing } from '@/components/landing/Pricing';
import { WhyTrustUs } from '@/components/landing/WhyTrustUs';
import { Faq } from '@/components/landing/Faq';
import { Contact } from '@/components/landing/Contact';
import { getExchangeRate } from '@/ai/flows/exchange-rate-flow';
import { ScrollToTopButton } from '@/components/shared/ScrollToTopButton';

export default async function Home() {
  const exchangeRateData = await getExchangeRate({ from: 'MAD', to: 'RUB' });
  const exchangeRate = exchangeRateData.rate;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero exchangeRate={exchangeRate} />
        <HowItWorks />
        <WhyTrustUs />
        <Problems />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
