import Link from "next/link";
import { Logo } from "@/components/shared/Logo";
import { Globe, MessageSquare, Rss, Video } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Integrations", href: "#" },
    { label: "API", href: "#" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "Help Center", href: "#" },
    { label: "Community", href: "#" },
    { label: "Status", href: "#" },
  ],
  Legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Cookies", href: "#" },
  ],
};

const socials = [
  { icon: Globe, href: "#", label: "Website" },
  { icon: MessageSquare, href: "#", label: "Chat" },
  { icon: Rss, href: "#", label: "Blog" },
  { icon: Video, href: "#", label: "Videos" },
];

export function Footer() {
  return (
    <footer className="border-t border-dark-border bg-dark-bg/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Logo size="small" />
            <p className="text-dark-muted text-sm mt-4 max-w-xs">
              Turn Instagram comments into sales automatically with AI-powered automation.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map((social) => (
                <a key={social.label} href={social.href} aria-label={social.label} className="w-9 h-9 rounded-lg bg-dark-card border border-dark-border flex items-center justify-center text-dark-muted hover:text-white hover:border-dark-border-hover transition-all duration-200">
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-dark-muted hover:text-white text-sm transition-colors duration-200">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-dark-border mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dark-muted-foreground text-sm">© {new Date().getFullYear()} InstaSales AI. All rights reserved.</p>
          <p className="text-dark-muted-foreground text-xs">Made with ❤️ for Instagram creators</p>
        </div>
      </div>
    </footer>
  );
}
