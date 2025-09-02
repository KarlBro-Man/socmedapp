import Link from "next/link";
import { H1, H2 } from "@/components/ui/Typography";
import { Button } from "@/components/ui/button";
import { getServerSession } from "next-auth";
import Hero from "@/components/landingpage/Hero";
import Features from "@/components/landingpage/Features";
import Benefits from "@/components/landingpage/Benefits";
import Demo from "@/components/landingpage/Demo";
import CtaSection from "@/components/landingpage/CtaSection";
import Faq from "@/components/landingpage/Faq";

const page = async () => {
  const session = await getServerSession();

  return (
    <div className="flex flex-col w-screen items-center">
      <Hero />
      {/* Body Div */}
      <div className="flex flex-col items-center justify-center gap-6 w-6/8 bg-amber-400">
        <Features />
        <Benefits />
        <Demo />
        <CtaSection />
        <Faq />
      </div>
    </div>
  );
};

export default page;
