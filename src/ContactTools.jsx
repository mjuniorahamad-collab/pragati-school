import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUpRight, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { Eyebrow, Photo } from "./components";
import { school } from "./data/content";

const welcomeMessage =
  "Hello, I would like to know more about Pragati Senior Secondary School.";

export function WhatsAppLink({
  children = "WhatsApp the school",
  message = welcomeMessage,
  className = "",
}) {
  return (
    <a
      className={`whatsapp-link ${className}`}
      href={`${school.whatsapp}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noreferrer"
    >
      <MessageCircle size={18} strokeWidth={1.6} aria-hidden="true" />
      <span>{children}</span>
      <ArrowUpRight size={15} aria-hidden="true" />
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}

export function ContactDock() {
  const { pathname, search } = useLocation();
  const [pastIntro, setPastIntro] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const params = new URLSearchParams(search);
  const eligible =
    ["/", "/admissions", "/contact"].includes(pathname) &&
    params.get("preview") !== "true" &&
    params.get("design") !== "original";

  useEffect(() => {
    if (!eligible) return;
    const update = () => {
      // Keep the first impression uncluttered; the header already has Enquire.
      setPastIntro(pathname !== "/" || window.scrollY > 420);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    const footer = document.querySelector(".site-footer");
    const observer = new IntersectionObserver(([entry]) => {
      setFooterVisible(entry.isIntersecting);
    });
    if (footer) observer.observe(footer);
    return () => {
      window.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [eligible, pathname]);

  if (!eligible) return null;
  return (
    <nav
      className="contact-dock"
      aria-label="Quick school contact"
      hidden={!pastIntro || footerVisible}
    >
      <a href={school.primary.href} className="contact-dock-call">
        <Phone size={17} strokeWidth={1.6} aria-hidden="true" />
        <span>Call the school</span>
      </a>
      <WhatsAppLink className="contact-dock-whatsapp">WhatsApp</WhatsAppLink>
    </nav>
  );
}

export function CampusMap() {
  const [mapOpen, setMapOpen] = useState(false);
  const frame = useRef(null);
  const loadButton = useRef(null);

  useEffect(() => {
    if (mapOpen) frame.current?.focus();
  }, [mapOpen]);

  function unloadMap() {
    setMapOpen(false);
    requestAnimationFrame(() => loadButton.current?.focus());
  }

  return (
    <section
      className="campus-map-section"
      id="school-map"
      aria-labelledby="campus-map-heading"
    >
      <div className="container campus-map-layout">
        <div className="campus-map-copy">
          <Eyebrow>YOUR WAY TO PRAGATI</Eyebrow>
          <h2 id="campus-map-heading">
            A familiar landmark.
            <br />A warm <em>welcome.</em>
          </h2>
          <address>
            <MapPin size={21} strokeWidth={1.4} aria-hidden="true" />
            <span>
              Near Police Station, Kandhla
              <br />
              Shamli, Uttar Pradesh – 247775
            </span>
          </address>
          <p>
            Coming to meet us? Please call the school before travelling to
            confirm a convenient time.
          </p>
          <a
            href={school.map}
            target="_blank"
            rel="noreferrer"
            className="map-directions-link"
          >
            Get directions <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <div className="campus-map-panel">
          <div className="campus-map-frame">
            {mapOpen ? (
              <>
                <iframe
                  ref={frame}
                  src={school.mapEmbed}
                  title="Google Map showing Pragati Senior Secondary School in Kandhla"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <button type="button" className="map-close" onClick={unloadMap}>
                  <X size={14} aria-hidden="true" /> Close map
                </button>
              </>
            ) : (
              <div className="map-placeholder">
                <Photo id="N01" sizes="(max-width: 760px) 92vw, 54vw" />
                <div className="map-placeholder-content">
                  <MapPin size={29} strokeWidth={1.2} aria-hidden="true" />
                  <span className="map-place-name">Pragati, Kandhla.</span>
                  <button
                    type="button"
                    ref={loadButton}
                    onClick={() => setMapOpen(true)}
                  >
                    Load interactive map{" "}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="campus-map-note">
            <p aria-live="polite">
              {mapOpen
                ? "Map provided by Google. If it does not display, use Get directions."
                : "The map connects to Google only when you load it. Google may use cookies."}
            </p>
            <span>KANDHLA · SHAMLI</span>
          </div>
        </div>
      </div>
    </section>
  );
}
