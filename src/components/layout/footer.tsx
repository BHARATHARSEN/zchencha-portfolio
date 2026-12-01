import { navLinks, site } from "@/data/site";
import { Separator } from "../ui/separator";
import { SocialLinks } from "../ui/socials";
export function Footer() {
  return (
    <footer className="footer wrap">
      <a
        className="footer-mark"
        href="#home"
        aria-label="zchencha. — Back to top"
      >
        zchencha<span>.</span>
      </a>
      <span>{site.sampleNotice}</span>
      <SocialLinks labels />
      <Separator className="footer-rule" />
      <nav aria-label="Footer navigation">
        {navLinks.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <div>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
