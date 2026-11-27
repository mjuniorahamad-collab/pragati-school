import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Layers2, X } from "lucide-react";
import HomeOriginal from "./HomeOriginal";
import HomeV2 from "./HomeV2";
import "./home-v2.css";

export default function Home() {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const original = params.get("design") === "original";
  const reviewMode = params.get("preview") === "true";
  const [toolsOpen, setToolsOpen] = useState(true);
  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [original]);
  return (
    <>
      {original ? <HomeOriginal /> : <HomeV2 />}
      {reviewMode && (
        <aside
          className={`design-preview-tools${toolsOpen ? "" : " is-collapsed"}`}
          aria-label="Homepage design comparison"
        >
          {toolsOpen ? (
            <>
              <span className="design-preview-label">
                <Layers2 size={15} aria-hidden="true" />
                <span>
                  HOMEPAGE
                  <br />
                  DESIGN PREVIEW
                </span>
              </span>
              <nav aria-label="Compare homepage designs">
                <Link
                  to="/?preview=true&design=original"
                  aria-current={original ? "page" : undefined}
                >
                  Original
                </Link>
                <Link
                  to="/?preview=true"
                  aria-current={!original ? "page" : undefined}
                >
                  V2
                </Link>
              </nav>
              <a
                href="https://pragati-school-six.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="design-preview-live"
                aria-label="Open the live school website in a new tab"
              >
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setToolsOpen(false)}
                aria-label="Minimize design comparison"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </>
          ) : (
            <button
              type="button"
              className="design-preview-reopen"
              onClick={() => setToolsOpen(true)}
            >
              <Layers2 size={16} aria-hidden="true" />
              Compare designs
            </button>
          )}
        </aside>
      )}
    </>
  );
}
