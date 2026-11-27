import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Download,
  Facebook,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  Sprout,
  X,
} from "lucide-react";
import { photos } from "./data/photos";
import { navItems, school } from "./data/content";
import { publicOrigin, publicPaths } from "./data/site";

export function usePageMeta(title, description) {
  const { pathname, search } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const params = new URLSearchParams(search);
    const alternateView = ["design", "preview", "category", "q", "photo"].some(
      (key) => params.has(key),
    );
    const indexable =
      import.meta.env.MODE === "production" &&
      publicPaths.includes(path) &&
      !alternateView;
    document
      .querySelector('meta[name="robots"]')
      ?.setAttribute(
        "content",
        indexable ? "index, follow" : "noindex, nofollow",
      );
    const canonical = publicOrigin + (path === "/" ? "/" : path);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", canonical);
    document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute("content", canonical);
    document.title = title
      ? `${title} | ${school.name}`
      : `${school.name} | Kandhla, Shamli`;
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", document.title);
    if (description) {
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute("content", description);
      document
        .querySelector('meta[property="og:description"]')
        ?.setAttribute("content", description);
    }
  }, [title, description, pathname, search]);
}

// The user-approved school logo, sourced from the school's public page.
// Keep the authentic artwork and historical inner wording intact.
export function SchoolLogo({
  className = "",
  decorative = true,
  eager = false,
  sizes = "64px",
  transparent = false,
}) {
  const asset = transparent
    ? "/assets/pragati-school-logo-transparent"
    : "/assets/pragati-school-logo";
  return (
    <img
      className={`school-logo${transparent ? " school-logo-transparent" : ""} ${className}`}
      src={`${asset}-192.webp`}
      srcSet={`${asset}-96.webp 96w, ${asset}-192.webp 192w, ${asset}-400.webp 400w`}
      sizes={sizes}
      width={400}
      height={400}
      alt={decorative ? "" : "Pragati Senior Secondary School logo"}
      aria-hidden={decorative ? "true" : undefined}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
    />
  );
}

export function Brand({ footer = false, onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={`brand ${footer ? "brand-footer" : ""}`}
      aria-label="Pragati Senior Secondary School — home"
    >
      <SchoolLogo
        eager={!footer}
        transparent={!footer}
        sizes={footer ? "64px" : "(max-width: 640px) 46px, 64px"}
      />
      <span className="brand-text">
        <span className="brand-name">PRAGATI</span>{" "}
        <span className="brand-subtitle">SENIOR SECONDARY SCHOOL</span>
      </span>
    </Link>
  );
}

export function Photo({
  id,
  className = "",
  eager = false,
  sizes = "(max-width: 700px) 100vw, 50vw",
  alt,
  ...props
}) {
  const photo = photos[id];
  if (!photo) return null;
  return (
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={alt ?? photo.alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      className={`photo ${className}`}
      {...props}
    />
  );
}

export function Button({
  children,
  to,
  href,
  variant = "primary",
  arrow = true,
  className = "",
  ...props
}) {
  const contents = (
    <>
      {children}
      {arrow && <ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" />}
    </>
  );
  const classes = `button button-${variant} ${className}`;
  return to ? (
    <Link className={classes} to={to} {...props}>
      {contents}
    </Link>
  ) : href ? (
    <a className={classes} href={href} {...props}>
      {contents}
    </a>
  ) : (
    <button className={classes} {...props}>
      {contents}
    </button>
  );
}

export function TextLink({ children, to, href, light = false, ...props }) {
  const className = `text-link ${light ? "text-link-light" : ""}`;
  return to ? (
    <Link className={className} to={to} {...props}>
      <span>{children}</span>
      <ArrowRight size={19} aria-hidden="true" />
    </Link>
  ) : (
    <a className={className} href={href} {...props}>
      <span>{children}</span>
      <ArrowUpRight size={19} aria-hidden="true" />
    </a>
  );
}

export function Eyebrow({ children, light = false, className = "" }) {
  return (
    <p className={`eyebrow ${light ? "eyebrow-light" : ""} ${className}`}>
      <span aria-hidden="true" />
      {children}
    </p>
  );
}

export function trapDialogFocus(event) {
  if (event.key !== "Tab") return;
  const dialog = event.currentTarget;
  const items = Array.from(
    dialog.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter(
    (item) =>
      item.getClientRects().length &&
      getComputedStyle(item).visibility !== "hidden",
  );
  if (!items.length) return;
  const first = items[0],
    last = items[items.length - 1];
  if (
    event.shiftKey &&
    (document.activeElement === first || document.activeElement === dialog)
  ) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dialog = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const element = dialog.current;
    if (open) {
      element.showModal();
      document.body.style.overflow = "hidden";
    } else {
      element.close();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <aside className="topbar" aria-label="School location and contact">
        <div className="container topbar-inner">
          <span className="topbar-location">
            <MapPin size={12} aria-hidden="true" /> Kandhla, Shamli · Uttar
            Pradesh
          </span>
          <div className="topbar-right">
            <span className="topbar-motto">
              Learning today. Shaping tomorrow.
            </span>
            <a href={school.primary.href}>
              <Phone size={11} aria-hidden="true" />
              {school.primary.display}
            </a>
          </div>
        </div>
      </aside>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container header-inner">
          <Brand />
          <nav aria-label="Main navigation" className="desktop-nav">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <Button to="/contact" className="header-contact">
              Let’s connect
            </Button>
            <Button to="/admissions" className="mobile-enquire" arrow={false}>
              Enquire
            </Button>
            <button
              type="button"
              className="menu-toggle icon-button"
              aria-label="Open navigation"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen(true)}
            >
              <Menu size={23} />
            </button>
          </div>
        </div>
      </header>
      <dialog
        className="navigation-dialog"
        id="mobile-navigation"
        ref={dialog}
        onKeyDown={trapDialogFocus}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
        aria-label="Site navigation"
      >
        <div className="mobile-navigation-content">
          <div className="mobile-nav-top">
            <Brand onClick={() => setOpen(false)} />
            <button
              className="icon-button"
              aria-label="Close navigation"
              onClick={() => setOpen(false)}
            >
              <X />
            </button>
          </div>
          <p className="micro-label">EXPLORE PRAGATI</p>
          <nav aria-label="Mobile navigation">
            {[
              { label: "Home", path: "/" },
              ...navItems,
              { label: "Contact", path: "/contact" },
            ].map((item, index) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={() => setOpen(false)}
              >
                <span className="mobile-nav-number">0{index + 1}</span>
                {item.label}
                <ArrowUpRight size={22} />
              </NavLink>
            ))}
          </nav>
          <div className="mobile-nav-contact">
            <span className="micro-label">A CONVERSATION IS A GOOD START.</span>
            <a href={school.primary.href}>
              {school.primary.display} <Phone size={18} />
            </a>
            <p>Kandhla, Shamli, Uttar Pradesh</p>
          </div>
        </div>
      </dialog>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-about">
            <Brand footer />
            <p>
              Where knowledge meets values
              <br />
              and dreams turn into reality.
            </p>
            <div className="social-links">
              <a
                href={school.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="School Facebook page (opens in a new tab)"
              >
                <Facebook size={17} />
              </a>
              <a
                href={school.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="School Instagram page (opens in a new tab)"
              >
                <Instagram size={18} />
              </a>
              <span>Our school, beyond the classroom.</span>
            </div>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <Link to="/our-school">Our school</Link>
            <Link to="/learning">Learning at Pragati</Link>
            <Link to="/admissions">Admissions</Link>
            <Link to="/gallery">School gallery</Link>
            <Link to="/updates">Updates & notices</Link>
          </div>
          <div className="footer-column footer-visit">
            <h2>Find us</h2>
            <p>
              Near Police Station
              <br />
              Kandhla, Shamli
              <br />
              Uttar Pradesh – 247775
            </p>
            <a
              href={school.map}
              target="_blank"
              rel="noreferrer"
              className="footer-directions"
            >
              Get directions <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="footer-column footer-contact">
            <h2>Let’s talk</h2>
            <a className="footer-phone" href={school.primary.href}>
              {school.primary.display}
            </a>
            <a
              className="footer-phone secondary-phone"
              href={school.secondary.href}
            >
              {school.secondary.display}
            </a>
            <a
              href={school.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="footer-whatsapp"
            >
              <MessageCircle size={15} aria-hidden="true" /> WhatsApp the school
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className="footer-hours">
              Monday–Saturday
              <br />
              8:30 AM–2:00 PM
              <small>Listed hours. Please call before visiting.</small>
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Pragati Senior Secondary School.
          </span>
          <span className="footer-bottom-tag">Learn. Explore. Grow.</span>
          <div>
            <Link to="/privacy">Privacy & site information</Link>
            <button
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)",
                  ).matches
                    ? "instant"
                    : "smooth",
                })
              }
              aria-label="Back to top"
            >
              Back to top <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  photo,
  caption,
  children,
  compact = false,
}) {
  return (
    <section className={`page-hero ${compact ? "page-hero-compact" : ""}`}>
      <div className="container">
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{eyebrow}</span>
        </div>
        <div className={`page-hero-content ${photo ? "with-image" : ""}`}>
          <div className="page-hero-copy">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1>{title}</h1>
            {description && <p className="hero-description">{description}</p>}
            {children}
          </div>
          {photo && (
            <figure className="page-hero-figure">
              <Photo id={photo} eager sizes="(max-width: 760px) 95vw, 45vw" />
              {caption && (
                <figcaption>
                  <span className="small-dot" />
                  {caption}
                </figcaption>
              )}
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}

export function VisitBanner({
  heading = (
    <>
      A new chapter starts
      <br />
      with a <em>conversation.</em>
    </>
  ),
  text = "Choosing a school is a personal decision. We’re here to help you get to know Pragati.",
  button = "Enquire about admissions",
  to = "/admissions",
}) {
  return (
    <section className="visit-banner">
      <div className="container visit-inner">
        <div>
          <Eyebrow>YOUR JOURNEY, OUR WELCOME</Eyebrow>
          <h2>{heading}</h2>
        </div>
        <div className="visit-copy">
          <p>{text}</p>
          <Button to={to}>{button}</Button>
          <a href={school.primary.href} className="visit-phone">
            <Phone size={14} />
            Or call {school.primary.display}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Faq({ items }) {
  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <details key={item.question} className="faq-item">
          <summary>
            <span className="faq-number">0{i + 1}</span>
            <span>{item.question}</span>
            <ChevronDown size={21} aria-hidden="true" />
          </summary>
          <div className="faq-answer">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

export function StoryCard({ story, index = 0 }) {
  return (
    <article className="story-card">
      <Link
        to={`/updates/${story.slug}`}
        className="story-image-link"
        aria-label={`Read: ${story.title}`}
      >
        <Photo
          id={story.photo}
          sizes="(max-width: 650px) 90vw, (max-width: 1000px) 45vw, 30vw"
        />
        <span className="story-image-arrow">
          <ArrowUpRight size={23} />
        </span>
      </Link>
      <div className="story-meta">
        <span>{story.category}</span>
        <span className="small-dot" />
        <time dateTime={story.isoDate}>{story.date}</time>
      </div>
      <h3>
        <Link to={`/updates/${story.slug}`}>{story.title}</Link>
      </h3>
      <p>{story.excerpt}</p>
      <Link to={`/updates/${story.slug}`} className="story-read">
        Read the story <ArrowRight size={16} />
      </Link>
    </article>
  );
}

export function DownloadChecklist({ className = "" }) {
  function download() {
    const text = `PRAGATI SENIOR SECONDARY SCHOOL\nA checklist for your school enquiry\n\nBefore your conversation\n[ ] Note your child's current class and the class you want to enquire about.\n[ ] Write down any questions you want to ask.\n\nQuestions for the school office\n[ ] Current class availability, curriculum and subject options\n[ ] Current admission dates and process\n[ ] Required documents\n[ ] Current fee structure and payment arrangements\n[ ] School timings and daily routine\n[ ] Arrangements for visiting the school\n\nContact\n${school.primary.display} (primary)\n${school.secondary.display} (additional)\n${school.address}\nListed hours: ${school.days}, ${school.hours}. Please call ahead.\n\nThis is a conversation checklist, not an application form or an appointment confirmation. Admission details must be confirmed with the school office.\n`;
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Pragati-school-enquiry-checklist.txt";
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <button onClick={download} className={`download-link ${className}`}>
      <Download size={17} />
      Save the enquiry checklist
      <ArrowUpRight size={15} />
    </button>
  );
}
