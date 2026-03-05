import logo from "@/assets/logo.png";
import { Facebook, Instagram, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/webcore_creators?igsh=MTQwNWprZnpveXdxMQ%3D%3D&utm_source=qr", icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com", icon: Facebook },
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: Linkedin },
  { label: "Email", href: "mailto:webcorecreators@gmail.com", icon: Mail },
];

const Footer = () => {
  return (
    <footer className="border-t border-border/50 relative">
      {/* Gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-[1px] gradient-bg opacity-30" />

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="Webcore Creators logo"
              className="h-10 w-auto object-contain"
            />
          </Link>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {footerLinks.map((link) => (
              <Link key={link.label} to={link.to} className="hover:text-foreground transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:border-neon-cyan hover:text-neon-cyan transition-colors"
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
