export function Marquee() {
  return (
    <div
      className="marquee"
      role="group"
      aria-label="Instagram Reels, YouTube Vlogs, Stories in motion"
    >
      <div className="marquee-track" aria-hidden="true">
        {Array.from({ length: 4 }, (_, i) => (
          <span key={i}>
            Instagram Reels <i>✳</i> YouTube Vlogs <i>✳</i> Stories in motion{" "}
            <i>✳</i>
          </span>
        ))}
      </div>
    </div>
  );
}
