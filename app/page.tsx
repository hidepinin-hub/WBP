import { Hero } from "@/components/home/Hero";
import { Purpose } from "@/components/home/Purpose";
import { Philosophy } from "@/components/home/Philosophy";
import { OurApproach } from "@/components/home/OurApproach";
import { Bridge } from "@/components/home/Bridge";
import { Services } from "@/components/home/Services";
import { Representatives } from "@/components/home/Representatives";
import { Offices } from "@/components/home/Offices";
import { Recruit } from "@/components/home/Recruit";
import { JournalPreview } from "@/components/home/JournalPreview";
import { Contact } from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Purpose />
      <Philosophy />
      <OurApproach />
      <Bridge />
      <Services />
      <Representatives />
      <Offices />
      <Recruit />
      <JournalPreview />
      <Contact />
    </>
  );
}
