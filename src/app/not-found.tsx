import Link from "next/link";
export default function NotFound() {
  return (
    <main className="case wrap">
      <p>404 / Missing frame</p>
      <h1>Out of frame.</h1>
      <p>This page could not be found.</p>
      <Link className="button button-orange" href="/">
        Return home
      </Link>
    </main>
  );
}
