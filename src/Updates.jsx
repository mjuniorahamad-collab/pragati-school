import React from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  CalendarDays,
  Phone,
  Search,
  X,
} from "lucide-react";
import {
  Button,
  Eyebrow,
  PageHero,
  Photo,
  StoryCard,
  TextLink,
  usePageMeta,
  VisitBanner,
} from "./components";
import { school, updates, galleryItems } from "./data/content";
import { photos } from "./data/photos";
import PhotoViewer from "./PhotoViewer";
import { NotFound } from "./Pages";

export function Updates() {
  usePageMeta(
    "Updates & notices",
    "School activity highlights and noticeboard information from Pragati Senior Secondary School, Kandhla. Creativity, science, sports, and shared celebrations.",
  );
  const [params, setParams] = useSearchParams();
  const search = params.get("q") || "";
  const categories = [
    "All updates",
    "Learning",
    "Creativity",
    "Sports",
    "School life",
  ];
  const category = categories.includes(params.get("category"))
    ? params.get("category")
    : "All updates";
  const filtered = updates.filter(
    (item) =>
      (category === "All updates" || item.category === category) &&
      `${item.title} ${item.excerpt} ${item.category}`
        .toLowerCase()
        .includes(search.toLowerCase().trim()),
  );
  function update(key, value) {
    const next = new URLSearchParams(params);
    if (!value || value === "All updates") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  }
  return (
    <>
      <PageHero
        eyebrow="Updates & notices"
        title={
          <>
            From our school,
            <br />
            <em>with joy.</em>
          </>
        }
        description="The ideas, activities, and shared moments that make up school life. A little window into what we’ve been creating, exploring, and celebrating."
        compact
      />
      <section
        className="updates-section"
        aria-labelledby="updates-stories-heading"
      >
        <div className="container">
          <h2 id="updates-stories-heading" className="sr-only">
            Stories from our school
          </h2>
          <div className="updates-toolbar">
            <div
              className="gallery-filters"
              role="group"
              aria-label="Filter school updates"
            >
              {categories.map((item) => (
                <button
                  key={item}
                  className={category === item ? "active" : ""}
                  aria-pressed={category === item}
                  onClick={() => update("category", item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="gallery-search">
              <Search size={16} />
              <input
                placeholder="Search school stories…"
                aria-label="Search school updates"
                value={search}
                onChange={(e) => update("q", e.target.value)}
              />
              {search && (
                <button
                  onClick={() => update("q", "")}
                  aria-label="Clear update search"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>
          <div className="updates-results" aria-live="polite">
            {filtered.length}{" "}
            {filtered.length === 1 ? "school story" : "school stories"}
          </div>
          {filtered.length ? (
            <div className="updates-grid">
              {filtered.map((item) => (
                <StoryCard key={item.slug} story={item} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Search size={34} strokeWidth={1.2} />
              <h2>
                A different search, <em>perhaps?</em>
              </h2>
              <p>We couldn’t find a story matching that combination.</p>
              <Button arrow={false} onClick={() => setParams({})}>
                See all school stories
              </Button>
            </div>
          )}
        </div>
      </section>
      <section className="noticeboard-section section" id="noticeboard">
        <div className="container noticeboard-grid">
          <div>
            <Eyebrow>THE NOTICEBOARD</Eyebrow>
            <h2>
              A note for
              <br />
              our <em>families.</em>
            </h2>
            <p>
              For current schedules, school circulars, and time-sensitive
              announcements, the school office is your best point of contact.
            </p>
            <TextLink href={school.primary.href}>
              Call the school office
            </TextLink>
          </div>
          <div className="noticeboard-panel">
            <div className="noticeboard-panel-top">
              <Bell size={21} strokeWidth={1.4} />
              <span>USEFUL INFORMATION</span>
            </div>
            <Link to="/admissions">
              <div>
                <span className="micro-label">ADMISSION ENQUIRIES</span>
                <h3>Thinking about joining Pragati?</h3>
                <p>
                  Find our enquiry guidance, helpful questions, and school
                  contacts.
                </p>
              </div>
              <ArrowUpRight size={22} />
            </Link>
            <Link to="/contact">
              <div>
                <span className="micro-label">SCHOOL VISITS</span>
                <h3>A quick call before you come.</h3>
                <p>
                  Please confirm the timings and arrangements with the school
                  office.
                </p>
              </div>
              <ArrowUpRight size={22} />
            </Link>
            <p className="noticeboard-note">
              Activity highlights are not admission notices. Current admission
              dates and circulars should be confirmed directly with the school.
            </p>
          </div>
        </div>
      </section>
      <VisitBanner />
    </>
  );
}

export function Article() {
  const { slug } = useParams();
  const story = updates.find((item) => item.slug === slug);
  const [photoParams, setPhotoParams] = useSearchParams();
  const storyPhotos = story
    ? [...new Set([story.photo, ...story.related])].map(
        (id) =>
          galleryItems.find((item) => item.id === id) || {
            id,
            title: photos[id].title,
            group: photos[id].category,
          },
      )
    : [];
  const selectedPhoto = storyPhotos.find(
    (item) => item.id === photoParams.get("photo"),
  );
  function selectPhoto(id) {
    const next = new URLSearchParams(photoParams);
    if (id) next.set("photo", id);
    else next.delete("photo");
    setPhotoParams(next, { replace: true });
  }
  usePageMeta(
    story?.title || "Story not found",
    story?.excerpt || "Explore stories from Pragati Senior Secondary School.",
  );
  if (!story) return <NotFound />;
  const more = updates.filter((item) => item.slug !== slug).slice(0, 2);
  return (
    <>
      <section className="article-header">
        <div className="container">
          <Link to="/updates" className="article-back">
            <ArrowLeft size={16} />
            All school stories
          </Link>
          <div className="article-meta">
            <span>{story.category}</span>
            <span className="small-dot" />
            <time dateTime={story.isoDate}>Published {story.date}</time>
          </div>
          <h1>{story.title}</h1>
          <p>{story.excerpt}</p>
        </div>
      </section>
      <section className="article-content">
        <div className="container article-layout">
          <aside className="article-aside">
            <span className="micro-label">A STORY FROM</span>
            <p>
              Pragati Senior
              <br />
              Secondary School
            </p>
            <span>Kandhla, Shamli</span>
            <hr />
            <a href={story.source} target="_blank" rel="noreferrer">
              View school’s original post <ArrowUpRight size={16} />
            </a>
          </aside>
          <div className="article-body">
            <figure className="article-lead-photo">
              <Link
                to={`?photo=${story.photo}`}
                className="article-photo-open"
                aria-label={`Enlarge photograph: ${photos[story.photo].title}`}
              >
                <Photo
                  id={story.photo}
                  eager
                  sizes="(max-width: 800px) 90vw, 65vw"
                />
                <span className="article-photo-cue" aria-hidden="true">
                  View photographs <ArrowUpRight size={17} />
                </span>
              </Link>
              <figcaption>
                A glimpse of {story.category.toLowerCase()} at Pragati Senior
                Secondary School.
              </figcaption>
            </figure>
            <div className="article-prose">
              {story.paragraphs.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </div>
            <div className="article-related-photos">
              {story.related
                .filter((id) => id !== story.photo)
                .map((id) => (
                  <Link
                    to={`?photo=${id}`}
                    key={id}
                    aria-label={`Enlarge photograph: ${photos[id].title}`}
                  >
                    <Photo id={id} sizes="(max-width: 650px) 80vw, 32vw" />
                    <span>
                      <ArrowUpRight size={22} />
                    </span>
                  </Link>
                ))}
            </div>
            <div className="article-source-note">
              <CalendarDays size={18} />
              <p>
                Publication date refers to the school’s original post.
                Photographs come from the school activity collection and may not
                have been taken on that exact day.
              </p>
            </div>
            <TextLink to="/gallery">Explore more school moments</TextLink>
          </div>
        </div>
      </section>
      <section className="section related-stories">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>MORE FROM OUR COMMUNITY</Eyebrow>
              <h2>
                Another little <em>discovery.</em>
              </h2>
            </div>
            <TextLink to="/updates">All updates</TextLink>
          </div>
          <div className="related-stories-grid">
            {more.map((item) => (
              <StoryCard key={item.slug} story={item} />
            ))}
          </div>
        </div>
      </section>
      <PhotoViewer
        key={story.slug}
        selected={selectedPhoto}
        items={storyPhotos}
        onChange={selectPhoto}
        onClose={() => selectPhoto(null)}
        contextLabel="STORY PHOTOGRAPHS"
      />
    </>
  );
}
