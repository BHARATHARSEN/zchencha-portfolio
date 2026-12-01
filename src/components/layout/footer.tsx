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
      <span>Sample portfolio · TODO(zchencha)</span>
      <SocialLinks />
      <div>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
