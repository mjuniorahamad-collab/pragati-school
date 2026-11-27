import React from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, Camera, Search, X } from "lucide-react";
import {
  Button,
  Eyebrow,
  PageHero,
  Photo,
  usePageMeta,
  VisitBanner,
} from "./components";
import { galleryGroups, galleryItems } from "./data/content";
import { photos } from "./data/photos";
import PhotoViewer from "./PhotoViewer";

export default function Gallery() {
  usePageMeta(
    "School gallery",
    "Explore authentic moments from Pragati Senior Secondary School: classroom activities, creativity, sports, celebrations, and the school campus in Kandhla.",
  );
  const [params, setParams] = useSearchParams();
  const category = galleryGroups.includes(params.get("category"))
    ? params.get("category")
    : "All moments";
  const search = params.get("q") || "";
  const selected = galleryItems.find((item) => item.id === params.get("photo"));
  const filtered = galleryItems.filter(
    (item) =>
      (category === "All moments" || item.group === category) &&
      `${item.title} ${item.group} ${photos[item.id].title}`
        .toLowerCase()
        .includes(search.toLowerCase().trim()),
  );
  const modalItems =
    selected && filtered.some((item) => item.id === selected.id)
      ? filtered
      : galleryItems;
  function changeFilter(key, value) {
    const next = new URLSearchParams(params);
    if (!value || (key === "category" && value === "All moments"))
      next.delete(key);
    else next.set(key, value);
    next.delete("photo");
    setParams(next, { replace: true });
  }
  function openPhoto(id) {
    const next = new URLSearchParams(params);
    next.set("photo", id);
    setParams(next, { replace: true });
  }
  function closePhoto() {
    const next = new URLSearchParams(params);
    next.delete("photo");
    setParams(next, { replace: true });
  }
  return (
    <>
      <PageHero
        eyebrow="The school gallery"
        title={
          <>
            Little moments.
            <br />
            <em>Lasting memories.</em>
          </>
        }
        description="A closer look at our school, through the things we learn, create, celebrate, and share. Every photograph, a glimpse of life at Pragati."
        compact
      />
      <section className="gallery-section">
        <div className="container">
          <div className="gallery-toolbar">
            <div
              className="gallery-filters"
              role="group"
              aria-label="Filter photographs by activity"
            >
              {galleryGroups.map((group) => (
                <button
                  key={group}
                  className={category === group ? "active" : ""}
                  onClick={() => changeFilter("category", group)}
                  aria-pressed={category === group}
                >
                  {group}
                </button>
              ))}
            </div>
            <div className="gallery-search">
              <Search size={16} aria-hidden="true" />
              <input
                value={search}
                onChange={(e) => changeFilter("q", e.target.value)}
                aria-label="Search school photographs"
                placeholder="Find a moment…"
              />
              {search && (
                <button
                  aria-label="Clear photo search"
                  onClick={() => changeFilter("q", "")}
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>
          <div className="gallery-summary">
            <p aria-live="polite">
              <Camera size={14} />
              {filtered.length} {filtered.length === 1 ? "moment" : "moments"}
              {category !== "All moments"
                ? ` · ${category}`
                : " · One school community"}
            </p>
            <span>
              Select a photograph to take a closer look{" "}
              <ArrowUpRight size={14} />
            </span>
          </div>
          {filtered.length ? (
            <div className="gallery-grid">
              {filtered.map((item, index) => (
                <button
                  className={`gallery-card ${item.id === "N01" ? "gallery-card-wide" : ""}`}
                  onClick={() => openPhoto(item.id)}
                  key={item.id}
                  title={`Open photograph: ${item.title}`}
                >
                  <div className="gallery-image">
                    <Photo
                      id={item.id}
                      sizes="(max-width: 550px) 90vw, (max-width: 900px) 45vw, 30vw"
                      eager={index < 3}
                    />
                    <span className="gallery-image-overlay">
                      <span>
                        <ArrowUpRight size={24} />
                      </span>
                    </span>
                    <span className="gallery-category">{item.group}</span>
                  </div>
                  <div className="gallery-card-caption">
                    <h2>{item.title}</h2>
                    <span aria-hidden="true">↗</span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Search size={35} strokeWidth={1.2} />
              <h2>
                No moments found. <em>Try another look?</em>
              </h2>
              <p>
                Try a different word, or explore all our school photographs.
              </p>
              <Button arrow={false} onClick={() => setParams({})}>
                Show all moments
              </Button>
            </div>
          )}
          <p className="gallery-note">
            Photographs show moments from school activities and may include
            earlier events or signage. Select an image to view it in full.
          </p>
        </div>
      </section>
      <VisitBanner
        heading={
          <>
            Like what you see?
            <br />
            Come <em>say hello.</em>
          </>
        }
        text="A photograph is a little introduction. A conversation with the school is a lovely next step."
        button="Get to know us in person"
        to="/contact"
      />
      <PhotoViewer
        selected={selected}
        items={modalItems}
        onChange={openPhoto}
        onClose={closePhoto}
      />
    </>
  );
}
