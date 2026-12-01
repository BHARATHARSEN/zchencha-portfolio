import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import type { VariantContext } from "./shared";

export function revealVariant({ all, calm }: VariantContext) {
  for (const value of all(".stat-value")) {
    const final = Number(value.dataset.value);
    gsap.fromTo(
      value,
      { textContent: 0 },
      {
        textContent: final,
        snap: { textContent: Number.isInteger(final) ? 1 : 0.1 },
        duration: 1.4,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: { trigger: value, start: "top 80%", once: true },
      },
    );
  }

  for (const element of all("[data-reveal]")) {
    gsap.fromTo(
      element,
      { y: calm ? 16 : 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      },
    );
  }
  gsap.fromTo(
    ".footer-mark",
    { clipPath: "inset(0 0 100% 0)" },
    {
      clipPath: "inset(0 0 0% 0)",
      duration: 1,
      ease: "power3.out",
      immediateRender: false,
      scrollTrigger: {
        trigger: ".footer-mark",
        start: "top 90%",
        once: true,
      },
    },
  );
}

export function contactVariant({ select, calm }: VariantContext) {
  SplitText.create(select(".contact-copy h2"), {
    type: "lines",
    mask: "lines",
    autoSplit: true,
    onSplit: (split) =>
      gsap.fromTo(
        split.lines,
        { yPercent: calm ? 44 : 110 },
        {
          yPercent: 0,
          stagger: 0.08,
          duration: 0.9,
          ease: "power4.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: ".contact-copy",
            start: "top 75%",
            once: true,
          },
        },
      ),
  });
}
