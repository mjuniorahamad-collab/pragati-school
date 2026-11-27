import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  HeartHandshake,
  Lightbulb,
  MapPin,
  Palette,
  Phone,
  Sprout,
  Trophy,
} from "lucide-react";
import { Button, Photo, usePageMeta } from "./components";
import { learningAreas, school, updates } from "./data/content";

const learningLabels = [
  {
    label: "A curious mind.",
    note: "IN THE CLASSROOM",
    photo: "N04",
    Icon: BookOpen,
  },
  {
    label: "A spark of an idea.",
    note: "THROUGH DISCOVERY",
    photo: "P03",
    Icon: Lightbulb,
  },
  {
    label: "A creative spirit.",
    note: "WITH IMAGINATION",
    photo: "N07",
    Icon: Palette,
  },
  {
    label: "A team to belong to.",
    note: "THROUGH PLAY",
    photo: "N11",
    Icon: Trophy,
  },
];

function SectionLabel({ children, light = false }) {
  return (
    <p className={`v2-label${light ? " v2-label-light" : ""}`}>
      <span aria-hidden="true" />
      {children}
    </p>
  );
}

function GrowthEmblem() {
  return (
    <div className="v2-growth-emblem" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs>
          <path
            id="v2-emblem-circle"
            d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
          />
        </defs>
        <text>
          <textPath href="#v2-emblem-circle">
            CURIOSITY · CHARACTER · COMMUNITY ·{" "}
          </textPath>
        </text>
      </svg>
      <Sprout size={34} strokeWidth={1.1} />
    </div>
  );
}

function useGentleReveals(root) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || !("IntersectionObserver" in window)) return;
    const elements = Array.from(
      root.current?.querySelectorAll("[data-v2-reveal]") || [],
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("v2-reveal-pending");
            entry.target.classList.add("v2-revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px 20px 0px" },
    );
    for (const element of elements) {
      // Above-the-fold content is never gated behind the observer.
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.classList.add("v2-reveal-pending");
        observer.observe(element);
      }
    }
    const showAll = () => {
      observer.disconnect();
      elements.forEach((element) =>
        element.classList.remove("v2-reveal-pending"),
      );
    };
    const revealFocused = (event) => {
      const pending = event.target.closest(".v2-reveal-pending");
      if (pending) {
        pending.classList.remove("v2-reveal-pending");
        observer.unobserve(pending);
      }
    };
    const area = root.current;
    area?.addEventListener("focusin", revealFocused);
    reduced.addEventListener("change", showAll);
    return () => {
      showAll();
      area?.removeEventListener("focusin", revealFocused);
      reduced.removeEventListener("change", showAll);
    };
  }, [root]);
}

function LearningExplorer() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const area = learningAreas[active];
  const onKeys = (event, index) => {
    let next;
    if (event.key === "ArrowDown" || event.key === "ArrowRight")
      next = (index + 1) % 4;
    if (event.key === "ArrowUp" || event.key === "ArrowLeft")
      next = (index + 3) % 4;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = 3;
    if (next !== undefined) {
      event.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };
  return (
    <section
      className="v2-learning v2-section"
      aria-labelledby="v2-learning-heading"
      id="learning-at-pragati"
    >
      <div className="container">
        <div className="v2-section-heading" data-v2-reveal>
          <div>
            <SectionLabel>LEARNING, IN EVERY DIRECTION</SectionLabel>
            <h2 id="v2-learning-heading">
              Find your <em>spark.</em>
            </h2>
          </div>
          <p>
            Some discoveries begin with a question.
            <br />
            Others begin with “let’s give it a try.”
          </p>
        </div>
        <div className="v2-explorer">
          <div className="v2-explorer-navigation">
            <p className="v2-explorer-hint">
              A LITTLE CURIOSITY GOES A LONG WAY.
            </p>
            <div
              className="v2-learning-tabs"
              role="tablist"
              aria-label="Explore learning at Pragati"
              aria-orientation="vertical"
            >
              {learningLabels.map(({ label, note, Icon }, index) => (
                <button
                  key={note}
                  data-v2-reveal
                  style={{ "--reveal-delay": `${index * 65}ms` }}
                  type="button"
                  role="tab"
                  id={`v2-learning-tab-${index}`}
                  aria-selected={active === index}
                  aria-controls="v2-learning-panel"
                  tabIndex={active === index ? 0 : -1}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onKeys(event, index)}
                  className={`v2-learning-tab${active === index ? " is-active" : ""}`}
                >
                  <span className="v2-tab-number" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span className="v2-tab-copy">
                    <span>{note}</span>
                    <strong>{label}</strong>
                  </span>
                  <span className="v2-tab-icon" aria-hidden="true">
                    <Icon size={23} strokeWidth={1.25} />
                    <ArrowUpRight size={22} strokeWidth={1.5} />
                  </span>
                </button>
              ))}
            </div>
            <Link to="/learning" className="v2-text-link">
              Explore learning at Pragati{" "}
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
          </div>
          <div
            className="v2-learning-panel"
            data-v2-reveal
            role="tabpanel"
            id="v2-learning-panel"
            aria-labelledby={`v2-learning-tab-${active}`}
            tabIndex={0}
          >
            <div className="v2-learning-image">
              {learningLabels.map(({ photo }, index) => (
                <div
                  className={`v2-learning-image-layer${active === index ? " is-active" : ""}`}
                  aria-hidden={active !== index}
                  key={photo}
                >
                  <Photo
                    id={photo}
                    sizes="(max-width: 760px) 94vw, 51vw"
                    alt={active === index ? undefined : ""}
                    style={{
                      objectPosition: index === 0 ? "center top" : "center 42%",
                    }}
                  />
                </div>
              ))}
              <span className="v2-photo-kicker">
                <span aria-hidden="true" />
                REAL MOMENTS AT PRAGATI
              </span>
              <span className="v2-learning-image-number" aria-hidden="true">
                0{active + 1}
                <span> / 04</span>
              </span>
            </div>
            <div className="v2-learning-caption" key={area.id}>
              <div>
                <h3>{area.title}</h3>
                <p>{area.short}</p>
              </div>
              <Link
                to={`/learning#${area.id}`}
                className="v2-circle-link"
                aria-label={`Read about ${area.tag.toLowerCase()}`}
              >
                <ArrowUpRight size={23} strokeWidth={1.4} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SchoolJournal() {
  const feature = updates[0];
  return (
    <section
      className="v2-journal v2-section"
      aria-labelledby="v2-journal-heading"
    >
      <div className="container">
        <div className="v2-section-heading" data-v2-reveal>
          <div>
            <SectionLabel>THE SCHOOL JOURNAL</SectionLabel>
            <h2 id="v2-journal-heading">
              Little stories.
              <br />
              <em>Lasting memories.</em>
            </h2>
          </div>
          <Link to="/updates" className="v2-text-link">
            All updates & notices <ArrowRight size={19} aria-hidden="true" />
          </Link>
        </div>
        <div className="v2-journal-grid" data-v2-reveal>
          <article className="v2-featured-story">
            <Link to={`/updates/${feature.slug}`} className="v2-featured-image">
              <span className="sr-only">Read: {feature.title}. </span>
              <Photo id="N09" sizes="(max-width: 760px) 94vw, 49vw" />
              <span className="v2-story-image-tag">
                CREATIVITY, IN FULL COLOUR
              </span>
              <span className="v2-image-arrow" aria-hidden="true">
                <ArrowUpRight size={23} />
              </span>
            </Link>
            <div className="v2-story-meta">
              <span>{feature.category}</span>
              <span aria-hidden="true">/</span>
              <time dateTime={feature.isoDate}>{feature.date}</time>
            </div>
            <h3>
              <Link to={`/updates/${feature.slug}`}>{feature.title}</Link>
            </h3>
            <p>{feature.excerpt}</p>
            <Link to={`/updates/${feature.slug}`} className="v2-small-link">
              Read the story <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </article>
          <div className="v2-journal-aside">
            {updates.slice(1, 3).map((story, index) => (
              <article className="v2-journal-story" key={story.slug}>
                <Link
                  to={`/updates/${story.slug}`}
                  className="v2-journal-thumbnail"
                  aria-label={`Read: ${story.title}`}
                >
                  <Photo
                    id={index === 0 ? "P10" : story.photo}
                    sizes="(max-width: 760px) 33vw, 175px"
                  />
                </Link>
                <div>
                  <div className="v2-story-meta">
                    <span>{story.category}</span>
                    <time dateTime={story.isoDate}>{story.date}</time>
                  </div>
                  <h3>
                    <Link to={`/updates/${story.slug}`}>{story.title}</Link>
                  </h3>
                  <p className="v2-journal-excerpt">{story.excerpt}</p>
                  <Link to={`/updates/${story.slug}`} className="v2-small-link">
                    Read the story <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
            <div className="v2-notice-card">
              <BookOpen size={26} strokeWidth={1.3} aria-hidden="true" />
              <div>
                <h3>A note for our families.</h3>
                <p>
                  For current schedules and circulars, please contact the school
                  office.
                </p>
                <Link to="/updates#noticeboard" className="v2-small-link">
                  Visit the noticeboard{" "}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomeV2() {
  const root = useRef(null);
  usePageMeta(
    "",
    "Pragati Senior Secondary School, Kandhla, Shamli. Discover our school, explore real moments of school life, and start a conversation.",
  );
  useGentleReveals(root);
  return (
    <div className="home-v2" ref={root}>
      <section className="v2-hero" aria-labelledby="v2-home-heading">
        <div className="container">
          <div className="v2-hero-heading">
            <div className="v2-hero-title">
              <SectionLabel>PRAGATI SENIOR SECONDARY SCHOOL</SectionLabel>
              <h1 id="v2-home-heading">
                A place to learn.
                <br />A future to <em>shape.</em>
              </h1>
            </div>
            <div className="v2-hero-intro">
              <p>
                Curious minds. Caring hearts. <br />A world of possibility,
                right here <br className="v2-desktop-break" />
                in Kandhla.
              </p>
              <Button to="/our-school">Discover our school</Button>
              <Link
                to="/admissions"
                className="v2-small-link v2-secondary-action"
              >
                Admission enquiries{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="v2-hero-photos">
            <Link to="/our-school" className="v2-campus-cover">
              <span className="sr-only">Discover our school. </span>
              <Photo
                id="N01"
                eager
                sizes="(max-width: 640px) 92vw, (max-width: 1000px) 68vw, 64vw"
              />
              <span className="v2-photo-kicker">
                <span aria-hidden="true" />
                OUR CAMPUS, OUR COMMUNITY
              </span>
              <span className="v2-campus-caption">
                <span>
                  This is where
                  <br />
                  <em>it begins.</em>
                </span>
                <span className="v2-image-arrow" aria-hidden="true">
                  <ArrowUpRight size={25} strokeWidth={1.4} />
                </span>
              </span>
            </Link>
            <div className="v2-portrait-wrap">
              <Link to="/gallery?photo=N08" className="v2-hero-portrait">
                <span className="sr-only">
                  View the rangoli teamwork photograph.{" "}
                </span>
                <Photo id="N08" eager sizes="(max-width: 640px) 46vw, 30vw" />
                <span className="v2-portrait-caption">
                  <span>THE JOY OF TAKING PART</span>
                  <strong className="v2-portrait-title-desktop">
                    A little colour.
                    <br />A lot of possibility.
                  </strong>
                  <strong className="v2-portrait-title-mobile">
                    Made with
                    <br />
                    imagination.
                  </strong>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </span>
              </Link>
              <GrowthEmblem />
            </div>
          </div>
          <div className="v2-hero-bottom">
            <span>
              <MapPin size={13} aria-hidden="true" />
              KANDHLA, SHAMLI · UTTAR PRADESH
            </span>
            <a href="#the-pragati-way">
              A little more about us <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section
        className="v2-values"
        id="the-pragati-way"
        aria-label="The Pragati way"
      >
        <div className="container v2-values-grid">
          <div className="v2-values-label">
            THE
            <br />
            PRAGATI WAY<span aria-hidden="true">↗</span>
          </div>
          {[
            {
              Icon: BookOpen,
              title: "Curious minds.",
              text: "The confidence to ask why.",
            },
            {
              Icon: HeartHandshake,
              title: "Caring hearts.",
              text: "Learning to grow together.",
            },
            {
              Icon: Sprout,
              title: "Open possibilities.",
              text: "Room to find your own way.",
            },
          ].map(({ Icon, title, text }) => (
            <div className="v2-value" key={title}>
              <Icon size={28} strokeWidth={1.1} aria-hidden="true" />
              <div>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        className="v2-intro v2-section"
        id="welcome-to-pragati"
        aria-labelledby="v2-intro-heading"
      >
        <div className="container v2-intro-grid" data-v2-reveal>
          <div className="v2-intro-aside">
            <SectionLabel>WELCOME TO PRAGATI</SectionLabel>
            <Link
              to="/gallery?photo=N15"
              className="v2-welcome-photo-link"
              aria-label="A classroom moment at Pragati — view the full photograph of a student drawing"
            >
              <figure className="v2-welcome-figure">
                <div className="v2-welcome-circle">
                  <Photo
                    id="N15"
                    sizes="(max-width: 640px) 224px, (max-width: 900px) 185px, (max-width: 1150px) 230px, 260px"
                  />
                </div>
                <figcaption>
                  <span>A classroom moment at Pragati</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </figcaption>
              </figure>
            </Link>
          </div>
          <div className="v2-intro-copy">
            <h2 id="v2-intro-heading">
              More than a school.
              <br />A place to <em>grow.</em>
            </h2>
            <div className="v2-intro-paragraphs">
              <p>
                A school is more than a place to study. It is a place to find
                your feet, your voice, and your own way forward.
              </p>
              <p>
                At Pragati Senior Secondary School in Kandhla, learning comes to
                life through classroom activities, creative expression, shared
                celebrations, and the simple joy of taking part.
              </p>
            </div>
            <Link to="/our-school" className="v2-text-link">
              Get to know our school <ArrowRight size={19} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <LearningExplorer />

      <section
        className="v2-life v2-section"
        id="school-life"
        aria-labelledby="v2-life-heading"
      >
        <div className="container">
          <div className="v2-section-heading" data-v2-reveal>
            <div>
              <SectionLabel light>LIFE AT PRAGATI</SectionLabel>
              <h2 id="v2-life-heading">
                More than lessons.
                <br />
                <em>Moments for life.</em>
              </h2>
            </div>
            <div className="v2-life-intro">
              <p>
                From decorating diyas to courtyard games,
                <br />
                here are a few moments from our school.
              </p>
              <Link to="/gallery" className="v2-text-link">
                Explore the gallery <ArrowRight size={19} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="v2-life-grid">
            {[
              {
                id: "N06",
                label: "ART & CELEBRATION",
                title: "Decorating diyas together.",
                galleryTitle: "Small details, big imagination",
              },
              {
                id: "N12",
                label: "SPORTS & GAMES",
                title: "Games in our courtyard.",
                galleryTitle: "The joy of taking part",
              },
              {
                id: "N05",
                label: "CLASSROOM CREATIVITY",
                title: "Gandhi Jayanti, in colour.",
                galleryTitle: "Proud of what we have made",
              },
            ].map(({ id, label, title, galleryTitle }, index) => (
              <Link
                to={`/gallery?photo=${id}`}
                className={`v2-life-moment v2-life-moment-${index + 1}`}
                key={id}
                data-v2-reveal
                style={{ "--reveal-delay": `${index * 85}ms` }}
              >
                <span className="sr-only">
                  View photograph: {galleryTitle}.{" "}
                </span>
                <div className="v2-moment-image">
                  <Photo id={id} sizes="(max-width: 650px) 90vw, 34vw" />
                  <span className="v2-moment-number" aria-hidden="true">
                    0{index + 1}
                  </span>
                </div>
                <div className="v2-moment-caption">
                  <div>
                    <span>{label}</span>
                    <h3>{title}</h3>
                  </div>
                  <ArrowUpRight
                    size={25}
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
          <div className="v2-life-footnote">
            <span>
              PHOTOGRAPHS FROM PRAGATI SENIOR SECONDARY SCHOOL, KANDHLA
            </span>
            <Sprout size={24} strokeWidth={1.1} aria-hidden="true" />
          </div>
        </div>
      </section>

      <SchoolJournal />

      <section className="v2-visit" aria-labelledby="v2-visit-heading">
        <div className="container v2-visit-grid" data-v2-reveal>
          <div className="v2-visit-copy">
            <SectionLabel>YOUR JOURNEY. OUR WELCOME.</SectionLabel>
            <h2 id="v2-visit-heading">
              A new chapter
              <br />
              starts with <em>hello.</em>
            </h2>
            <p>
              Choosing a school is a personal decision.
              <br />
              We’re here to help you get to know Pragati.
            </p>
            <Button to="/admissions">Enquire about admissions</Button>
          </div>
          <div className="v2-visit-details">
            <span className="v2-overline">LET’S START A CONVERSATION</span>
            <a href={school.primary.href} className="v2-main-phone">
              <Phone size={23} strokeWidth={1.3} aria-hidden="true" />
              {school.primary.display}
            </a>
            <a href={school.secondary.href} className="v2-secondary-phone">
              Additional contact <span>{school.secondary.display}</span>
            </a>
            <div className="v2-visit-address">
              <MapPin size={20} strokeWidth={1.3} aria-hidden="true" />
              <p>
                Near Police Station, Kandhla
                <br />
                Shamli, Uttar Pradesh – 247775
              </p>
            </div>
            <Link to="/contact" className="v2-text-link">
              Plan a school visit <ArrowRight size={19} aria-hidden="true" />
            </Link>
            <small>Please call before travelling.</small>
          </div>
        </div>
      </section>
    </div>
  );
}
