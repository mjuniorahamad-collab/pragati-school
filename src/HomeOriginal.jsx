import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  HeartHandshake,
  Lightbulb,
  MapPin,
  MoveUpRight,
  Palette,
  Sprout,
  Trophy,
} from "lucide-react";
import {
  Button,
  Eyebrow,
  Photo,
  StoryCard,
  TextLink,
  usePageMeta,
  VisitBanner,
} from "./components";
import { learningAreas, updates } from "./data/content";

function GrowthSeal() {
  return (
    <div className="growth-seal" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs>
          <path
            id="seal-circle"
            d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
          />
        </defs>
        <text>
          <textPath href="#seal-circle" startOffset="0%">
            LEARN · EXPLORE · GROW · TOGETHER ·{" "}
          </textPath>
        </text>
      </svg>
      <Sprout size={33} strokeWidth={1.2} />
    </div>
  );
}

export default function Home() {
  usePageMeta(
    "",
    "Discover Pragati Senior Secondary School in Kandhla, Shamli. A place to learn, explore, and grow. School life, admissions guidance, gallery, and contacts.",
  );
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <Eyebrow>KANDHLA, SHAMLI · UTTAR PRADESH</Eyebrow>
            <h1>
              A place to learn.
              <br />A future to <em>shape.</em>
            </h1>
            <p>
              Curious minds. Caring hearts. A world of possibility.
              <br className="desktop-break" /> Welcome to Pragati Senior
              Secondary School.
            </p>
            <div className="hero-buttons">
              <Button to="/our-school">Discover our school</Button>
              <Link to="/admissions" className="hero-enquiry">
                Admission enquiries <ArrowUpRight size={17} />
              </Link>
            </div>
            <a href="#the-pragati-way" className="scroll-cue">
              <span>
                <ArrowDown size={14} />
              </span>
              A little more about us
            </a>
          </div>
          <div className="hero-visual">
            <div className="hero-photo-frame">
              <Photo id="N01" eager sizes="(max-width: 760px) 95vw, 50vw" />
              <span className="campus-label">
                <span className="small-dot" />
                OUR CAMPUS, OUR COMMUNITY
              </span>
              <div className="hero-image-shade" />
            </div>
            <GrowthSeal />
            <div className="hero-photo-note">
              <Photo id="N03" eager sizes="150px" />
              <div>
                <span className="micro-label">THE JOY OF DISCOVERY</span>
                <p>
                  Little moments.
                  <br />
                  <em>Lifelong possibilities.</em>
                </p>
                <Link
                  to="/gallery"
                  aria-label="Explore moments in the school gallery"
                >
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
            <span className="hero-location">
              <MapPin size={12} />A little glimpse of life at Pragati
            </span>
          </div>
        </div>
        <div className="container values-strip" id="the-pragati-way">
          <span className="values-label">
            THE
            <br />
            PRAGATI WAY
          </span>
          <div>
            <BookOpen size={24} strokeWidth={1.35} />
            <span>
              Inspired by curiosity<small>Making room for new ideas.</small>
            </span>
          </div>
          <div>
            <Sprout size={25} strokeWidth={1.35} />
            <span>
              Rooted in values<small>Learning to be, as well as to know.</small>
            </span>
          </div>
          <div>
            <HeartHandshake size={25} strokeWidth={1.35} />
            <span>
              Growing together<small>Every child. Every little step.</small>
            </span>
          </div>
        </div>
      </section>

      <section className="section welcome-section">
        <div className="container welcome-grid">
          <div className="welcome-visual">
            <div className="welcome-photo-main">
              <Photo id="N08" sizes="(max-width: 760px) 80vw, 37vw" />
              <span className="photo-index">
                01 / THE EVERYDAY MAGIC OF SCHOOL
              </span>
            </div>
            <div className="welcome-photo-small">
              <Photo id="N09" sizes="(max-width: 760px) 40vw, 18vw" />
            </div>
            <span className="welcome-script">
              A little colour.
              <br />A lot of possibility.
            </span>
          </div>
          <div className="welcome-copy">
            <Eyebrow>WELCOME TO PRAGATI</Eyebrow>
            <h2>
              Rooted in values.
              <br />
              Open to <em>possibility.</em>
            </h2>
            <p className="lead-paragraph">
              A school is more than a place to study.
              <br />
              It is a place to find your feet, your voice, and your own way
              forward.
            </p>
            <p>
              At Pragati Senior Secondary School in Kandhla, learning comes to
              life through classroom activities, creative expression, shared
              celebrations, and the simple joy of taking part.
            </p>
            <div className="welcome-points">
              <span>
                <span className="small-cross">+</span>Curiosity to ask.
                Confidence to try.
              </span>
              <span>
                <span className="small-cross">+</span>Learning that grows with
                the child.
              </span>
            </div>
            <TextLink to="/our-school">Get to know our school</TextLink>
          </div>
        </div>
      </section>

      <section className="section learning-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>LEARNING, IN EVERY DIRECTION</Eyebrow>
              <h2>
                A world to discover.
                <br />
                <em>Every day.</em>
              </h2>
            </div>
            <div className="section-heading-aside">
              <p>
                From a first question to a shared achievement, there’s more than
                one way to grow.
              </p>
              <TextLink to="/learning">Explore learning at Pragati</TextLink>
            </div>
          </div>
          <div className="learning-cards">
            {learningAreas.map((area, i) => {
              const Icon = [BookOpen, Lightbulb, Palette, Trophy][i];
              return (
                <Link
                  to={`/learning#${area.id}`}
                  className="learning-card"
                  key={area.id}
                >
                  <Photo
                    id={i === 0 ? "N04" : i === 2 ? "N07" : area.photo}
                    sizes="(max-width: 650px) 85vw, (max-width: 1000px) 45vw, 25vw"
                  />
                  <div className="learning-card-top">
                    <span>0{i + 1}</span>
                    <Icon size={22} strokeWidth={1.25} />
                  </div>
                  <div className="learning-card-bottom">
                    <span className="micro-label">{area.tag}</span>
                    <h3>
                      {
                        [
                          "A curious mind.",
                          "A spark of an idea.",
                          "A creative spirit.",
                          "A team to belong to.",
                        ][i]
                      }
                    </h3>
                    <span className="round-arrow">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
          <p className="learning-footnote">
            <span className="small-dot" />
            Real moments from our school. Real opportunities to take part.
          </p>
        </div>
      </section>

      <section className="life-section">
        <div className="container life-grid">
          <div className="life-copy">
            <Eyebrow light>LIFE BEYOND THE LESSON</Eyebrow>
            <h2>
              Some of the best
              <br />
              memories start
              <br />
              with <em>“let’s try.”</em>
            </h2>
            <p>
              A game with friends. A colourful celebration. Something made with
              care. These are the moments that make school life, well, life.
            </p>
            <Button to="/gallery" variant="light">
              Step inside our gallery
            </Button>
            <div className="life-handwritten">
              A glimpse of our everyday.
              <svg viewBox="0 0 96 35" fill="none" aria-hidden="true">
                <path
                  d="M1 11C24 28 58 31 89 9m-18 0 21-4-7 20"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          </div>
          <div className="life-photos">
            <figure className="life-photo-one">
              <Photo id="N06" sizes="(max-width: 760px) 65vw, 30vw" />
              <figcaption>Small creations. Shared smiles.</figcaption>
            </figure>
            <figure className="life-photo-two">
              <Photo id="N12" sizes="(max-width: 760px) 40vw, 20vw" />
              <figcaption>A little play goes a long way.</figcaption>
            </figure>
            <span className="life-dot-grid" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="section stories-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>FROM OUR SCHOOL COMMUNITY</Eyebrow>
              <h2>
                Good things
                <br />
                are <em>happening.</em>
              </h2>
            </div>
            <TextLink to="/updates">All updates & notices</TextLink>
          </div>
          <div className="stories-grid">
            {updates.slice(0, 3).map((story, index) => (
              <StoryCard key={story.slug} story={story} index={index} />
            ))}
          </div>
          <div className="notice-strip">
            <span className="notice-strip-icon">
              <BookOpen size={19} strokeWidth={1.5} />
            </span>
            <div>
              <strong>Looking for a school notice?</strong>
              <span>
                Contact the school office for current schedules and circulars.
              </span>
            </div>
            <Link to="/updates#noticeboard">
              Visit the noticeboard <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <VisitBanner />
    </div>
  );
}
