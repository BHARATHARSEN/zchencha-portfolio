"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { Arrow } from "../ui/arrow";
import { SocialLinks } from "../ui/socials";
import { MotionButton, MotionStatus } from "../ui/motion-button";

export function Contact() {
  const [copyStatus, setCopyStatus] = useState("");
  const toastTimeout = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(toastTimeout.current), []);
  const [localTime, setLocalTime] = useState("");
  useEffect(() => {
    const update = () =>
      setLocalTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: site.timeZone,
          hour: "numeric",
          minute: "2-digit",
          timeZoneName: "short",
        }).format(new Date()),
      );
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);
  const copyEmail = async () => {
    window.clearTimeout(toastTimeout.current);
    try {
      await navigator.clipboard.writeText(site.email);
      setCopyStatus("Copied sample email address");
    } catch {
      setCopyStatus("Copy this address: " + site.email);
    }
    toastTimeout.current = window.setTimeout(() => setCopyStatus(""), 2200);
  };
  return (
    <section className="contact section-wipe" id="contact">
      <div className="wrap contact-layout">
        <div className="section-count">
          <span>05</span> Contact
        </div>
        <div className="contact-copy">
          <h2>
            {site.sections.contact.lead}
            <br />
            <span className="ghost ghost-orange">
              {site.sections.contact.title}
            </span>
          </h2>
          <p>{site.sections.contact.description}</p>
          <div className="contact-actions">
            <a
              className="button button-orange magnetic"
              data-magnetic
              href={`mailto:${site.email}`}
            >
              Say hello <Arrow diagonal />
            </a>
            <MotionButton variant="quiet" type="button" onClick={copyEmail}>
              Copy email
            </MotionButton>
          </div>
          <p className="sample-notice">{site.sections.contact.notice}</p>
        </div>
        <div className="contact-aside">
          <span className="asterisk" aria-hidden="true">
            ✳
          </span>
          <p>
            Instagram Reels
            <br />
            and YouTube vlogs.
          </p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <p className="local-time">
            {site.timeLabel} · {localTime || "Local time"}
          </p>
        </div>
      </div>
      <div className="wrap">
        <SocialLinks labels />
      </div>
      <MotionStatus message={copyStatus} />
    </section>
  );
}
