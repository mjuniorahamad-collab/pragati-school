import React, { useEffect, useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { trapDialogFocus } from "./components";
import { photos } from "./data/photos";

// Shared by the gallery and individual stories. Opening a story photograph
// never takes the reader away from the article or loses their scroll position.
export default function PhotoViewer({
  selected,
  items,
  onChange,
  onClose,
  contextLabel = "SCHOOL GALLERY",
}) {
  const modal = useRef(null);
  const touchStart = useRef(null);
  const isOpen = Boolean(selected);
  const index = items.findIndex((item) => item.id === selected?.id);

  useEffect(() => {
    const element = modal.current;
    if (!isOpen) return;
    const overflowBeforeOpen = document.body.style.overflow;
    const opener = document.activeElement;
    if (!element.open) element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      if (element.open) element.close();
      document.body.style.overflow = overflowBeforeOpen;
      if (opener?.isConnected && typeof opener.focus === "function") {
        opener.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  function move(direction) {
    if (items.length > 1) {
      onChange(items[(index + direction + items.length) % items.length].id);
    }
  }

  return (
    <dialog
      ref={modal}
      className="photo-dialog"
      aria-label="School photo viewer"
      aria-labelledby={selected ? "photo-dialog-title" : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        trapDialogFocus(event);
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      {selected && (
        <>
          <div className="lightbox-top">
            <span>
              PRAGATI <span className="lightbox-divider">/</span> {contextLabel}
            </span>
            <div>
              <span aria-live="polite" aria-atomic="true">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                className="icon-button"
                onClick={onClose}
                aria-label="Close photo viewer"
              >
                <X size={24} aria-hidden="true" />
              </button>
            </div>
          </div>
          <div
            className="lightbox-stage"
            onClick={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
            onTouchStart={(event) => {
              if (event.touches.length === 1) {
                touchStart.current = {
                  x: event.touches[0].clientX,
                  y: event.touches[0].clientY,
                };
              } else touchStart.current = null;
            }}
            onTouchEnd={(event) => {
              if (!touchStart.current || !event.changedTouches.length) return;
              const dx = event.changedTouches[0].clientX - touchStart.current.x;
              const dy = event.changedTouches[0].clientY - touchStart.current.y;
              if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                move(dx > 0 ? -1 : 1);
              }
              touchStart.current = null;
            }}
          >
            <button
              type="button"
              className="lightbox-arrow lightbox-prev"
              aria-label="Previous photograph"
              onClick={() => move(-1)}
              disabled={items.length < 2}
            >
              <ChevronLeft size={25} aria-hidden="true" />
            </button>
            <img
              key={selected.id}
              src={photos[selected.id].src}
              width={photos[selected.id].width}
              height={photos[selected.id].height}
              alt={photos[selected.id].alt}
              className="lightbox-image"
            />
            <button
              type="button"
              className="lightbox-arrow lightbox-next"
              aria-label="Next photograph"
              onClick={() => move(1)}
              disabled={items.length < 2}
            >
              <ChevronRight size={25} aria-hidden="true" />
            </button>
          </div>
          <div className="lightbox-caption">
            <div>
              <span className="micro-label">{selected.group}</span>
              <h2 id="photo-dialog-title">{selected.title}</h2>
            </div>
            <a
              href={photos[selected.id].source}
              target="_blank"
              rel="noreferrer"
            >
              View original post <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <span className="lightbox-hint">
            Use ← → to explore · Esc to close · Swipe on mobile
          </span>
        </>
      )}
    </dialog>
  );
}
