import { TransitionLink } from "@/components/motion/transition-link";

export const metadata = { title: "Out of frame — zchencha", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="case wrap">
      <p>404 / Missing frame</p>
      <h1>Out of frame.</h1>
      <p>This page could not be found.</p>
      <TransitionLink className="button button-orange" href="/">
        Return home
      </TransitionLink>
    </main>
  );
}
