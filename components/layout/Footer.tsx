import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { footerLinks, siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-charcoal/10 bg-mist text-charcoal/70">
      <Container className="flex flex-col gap-12 py-20">
        <div className="flex flex-col items-start gap-6">
          <Image
            src="/logo/WhiteBridge_tate_white.png"
            alt="White Bridge Partners"
            width={653}
            height={400}
            className="h-16 w-auto shrink-0 md:h-20"
          />
          <p className="max-w-md text-sm leading-loose text-charcoal/60">
            {siteConfig.tagline}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 border-t border-charcoal/10 pt-10 text-sm sm:grid-cols-3 md:grid-cols-5">
          {footerLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-charcoal/60 transition-colors duration-300 hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-charcoal/10 pt-10 text-xs text-charcoal/40">
          <p>{siteConfig.nameJa}</p>
          <p>{siteConfig.headOfficeAddress}</p>
          <p>© {new Date().getFullYear()} White Bridge Partners. All Rights Reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
