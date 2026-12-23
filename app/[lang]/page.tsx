import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import ProblemTabs from "@/components/ProblemTabs";
import Servers from "@/components/Servers";
import HowItWorks from "@/components/HowItWorks";
import Payment from "@/components/Payment";
import ShipForm from "@/components/ShipForm";
import CtaBand from "@/components/CtaBand";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import Effects from "@/components/Effects";
import { getDictionary, hasLocale } from "@/lib/i18n";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <Header t={t.header} lang={lang} />
      <main id="conteudo">
        <Hero t={t.hero} s={t.stats} locale={t.numberLocale} />
        <Services t={t.services} />
        <ProblemTabs t={t.problems} />
        <Servers t={t.servers} />
        <HowItWorks t={t.how} />
        <Payment t={t.payment} />
        <ShipForm t={t.form} />
        <CtaBand t={t.cta} />
        <Contact t={t.contact} />
      </main>
      <Footer t={t.footer} />
      <FloatingButtons t={t.fab} />
      <Effects locale={t.numberLocale} />
    </>
  );
}
