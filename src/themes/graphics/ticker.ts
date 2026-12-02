import gsap from "gsap";

export function watchGraphic(
  target: Element,
  calm: boolean,
  draw: (seconds: number) => void,
) {
  const query = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  let time = 0;
  let last = 0;
  const frame = (seconds: number) => {
    if (seconds - last < 1 / 30) return;
    time += Math.min(seconds - last, 0.05);
    last = seconds;
    draw(time);
  };
  const update = () => {
    gsap.ticker.remove(frame);
    if (visible && !document.hidden && !calm && !query.matches) {
      last = gsap.ticker.time;
      gsap.ticker.add(frame);
    }
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  observer.observe(target);
  document.addEventListener("visibilitychange", update);
  query.addEventListener("change", update);
  draw(0);
  return () => {
    observer.disconnect();
    gsap.ticker.remove(frame);
    document.removeEventListener("visibilitychange", update);
    query.removeEventListener("change", update);
  };
}
