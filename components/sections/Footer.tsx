import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { hideEmptyBlog } from "@/lib/content";
import { ClosingTile } from "@/components/sections/ClosingTile";
import { QuickContactForm } from "@/components/contact/QuickContactForm";
import { Button } from "@/components/ui/Button";
import { TrustLine } from "@/components/ui/TrustLine";
import {
  FiverrIcon,
  LinkedInIcon,
  InstagramIcon,
  FacebookIcon,
} from "@/components/ui/SocialIcons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { label: "Fiverr", href: profile.links.fiverr, icon: FiverrIcon },
    { label: "LinkedIn", href: profile.links.linkedin, icon: LinkedInIcon },
    { label: "Instagram", href: profile.links.instagram, icon: InstagramIcon },
    { label: "Facebook", href: profile.links.facebook, icon: FacebookIcon },
  ];

  return (
    <footer className="mt-[76px] pb-6 space-y-[20px]">
      {/* Dark closing tile */}
      <ClosingTile>
      <section className="bg-ink text-tile tile-lg grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
        <div className="flex flex-col justify-between gap-8">
          <div className="space-y-5 max-w-[560px]">
            <h2 className="text-h2 text-tile">{profile.copy.footerHeading}</h2>
            <p className="text-intro text-mint">{profile.copy.footerBody}</p>
          </div>
          <div className="space-y-5">
            <Button
              href={profile.links.fiverr}
              external
              variant="green"
              size="lg"
            >
              <span>{profile.copy.secondaryCta}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <TrustLine tone="dark" />
          </div>
        </div>

        <QuickContactForm />
      </section>
      </ClosingTile>

      {/* Simple bottom row: page links, social links, copyright */}
      <div className="px-2 py-4 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          {hideEmptyBlog(profile.footerLinks).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-menu text-muted hover:text-green interactive-color"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex items-center justify-center w-10 h-10 rounded-[14px] bg-tile text-ink hover:bg-green hover:text-tile interactive-color"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          <p className="text-[16px] text-muted">
            © {currentYear} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
