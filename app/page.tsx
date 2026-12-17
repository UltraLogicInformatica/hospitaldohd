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

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Services />
        <ProblemTabs />
        <Servers />
        <HowItWorks />
        <Payment />
        <ShipForm />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
      <Effects />
    </>
  );
}
