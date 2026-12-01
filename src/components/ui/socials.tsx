import { socials } from "@/data/site";

const paths = {
  instagram:
    "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm1-5h1",
  youtube: "M5 5h14q3 0 3 7t-3 7H5q-3 0-3-7t3-7Zm5 4v6l5-3Z",
  linkedin: "M4 9v12M4 4v1M10 21V9m0 5q2-6 6-5t4 5v7",
  substack: "M3 3h18M3 7h18M4 11h16v10l-8-5-8 5Z",
  x: "M3 3h5l13 18h-5ZM20 3 4 21",
};

export function SocialLinks({ labels = false }: { labels?: boolean }) {
  return (
    <div className={labels ? "social-directory" : "social-icons"}>
      {socials.map((profile) => {
        const label = [profile.label, profile.handle, "opens in a new tab"]
          .filter(Boolean)
          .join(", ");
        const icon = profile.id.split("-")[0] as keyof typeof paths;
        return (
          <a
            key={profile.id}
            data-social={profile.id}
            href={profile.href}
            aria-label={label}
            title={label}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d={paths[icon]} />
            </svg>
            {(labels || profile.placeholder) && (
              <span>
                {profile.label}
                {labels && profile.handle && ` ${profile.handle}`}
              </span>
            )}
          </a>
        );
      })}
    </div>
  );
}
