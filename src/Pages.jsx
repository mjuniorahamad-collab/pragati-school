import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCheck,
  ChevronRight,
  Clock3,
  Copy,
  Download,
  FileCheck2,
  HeartHandshake,
  Lightbulb,
  MapPin,
  MessageCircle,
  Phone,
  Route,
  ShieldCheck,
  Sprout,
  Users,
} from "lucide-react";
import {
  Button,
  SchoolLogo,
  DownloadChecklist,
  Eyebrow,
  Faq,
  PageHero,
  Photo,
  TextLink,
  usePageMeta,
  VisitBanner,
} from "./components";
import { admissionFaqs, learningAreas, school } from "./data/content";
import { CampusMap, WhatsAppLink } from "./ContactTools";

export function OurSchool() {
  usePageMeta(
    "Our school",
    "Get to know Pragati Senior Secondary School, Kandhla: curiosity, creativity, values, and the everyday experiences that bring a school community together.",
  );
  return (
    <>
      <PageHero
        eyebrow="Our school"
        title={
          <>
            A place to belong.
            <br />
            Room to <em>become.</em>
          </>
        }
        description="Every school has a story. Ours lives in the questions children ask, the things they create, and the memories they make together."
        photo="N01"
        caption="Pragati Senior Secondary School · Kandhla, Shamli"
      />
      <section
        className="section about-intro"
        id="get-to-know-pragati"
        aria-labelledby="about-intro-heading"
      >
        <div className="container about-intro-grid about-intro-portrait-layout">
          <div className="about-intro-story">
            <Eyebrow>GET TO KNOW PRAGATI</Eyebrow>
            <h2 id="about-intro-heading">
              Growing minds.
              <br />
              Growing <em>possibilities.</em>
            </h2>
            <div className="about-intro-paragraphs">
              <p>
                Pragati Senior Secondary School is located in Kandhla, in the
                Shamli district of Uttar Pradesh. Our school life brings
                together learning, creativity, participation, and shared
                experiences.
              </p>
              <p>
                Whether it is a classroom project, a game with friends, or a
                celebration of something students have made, each moment is an
                opportunity to ask, to try, and to grow.
              </p>
            </div>
            <TextLink to="/learning">Explore learning at Pragati</TextLink>
          </div>
          <Link
            to="/gallery?photo=N07"
            className="about-portrait-link"
            aria-label="Creating a display, together — view the full school photograph"
          >
            <figure className="about-portrait-figure">
              <div className="about-portrait-frame">
                <Photo
                  id="N07"
                  sizes="(max-width: 410px) 115vw, (max-width: 760px) 450px, (max-width: 1150px) 50vw, 500px"
                />
              </div>
              <figcaption>
                <span>Creating a display, together.</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </figcaption>
            </figure>
          </Link>
        </div>
      </section>
      <section className="values-section section">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>WHAT MATTERS TO US</Eyebrow>
              <h2>
                The little things.
                <br />
                The <em>lasting things.</em>
              </h2>
            </div>
            <p className="section-heading-text">
              We believe education should make room for the person a child is
              becoming—not only the things they are learning.
            </p>
          </div>
          <div className="value-cards">
            {[
              {
                icon: Lightbulb,
                number: "01",
                title: "Curiosity",
                text: "The courage to ask why. The joy of finding out. The freedom to see a familiar thing in a new way.",
              },
              {
                icon: Sprout,
                number: "02",
                title: "Character",
                text: "Thoughtfulness in small actions. Respect for one another. Learning that carries into everyday life.",
              },
              {
                icon: HeartHandshake,
                number: "03",
                title: "Community",
                text: "A shared project. An encouraging word. The feeling that learning and growing are things we do together.",
              },
            ].map((item) => (
              <article className="value-card" key={item.title}>
                <div className="value-card-top">
                  <item.icon size={31} strokeWidth={1.2} />
                  <span>{item.number}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="school-quote">
        <div className="container">
          <SchoolLogo decorative={false} sizes="84px" />
          <Eyebrow light>THE SPIRIT OF PRAGATI</Eyebrow>
          <blockquote>
            “Where knowledge meets values
            <br />
            and dreams turn into <em>reality.</em>”
          </blockquote>
          <span className="quote-rule" />
        </div>
      </section>
      <section className="section campus-section">
        <div className="container campus-grid">
          <figure className="campus-photo">
            <Photo id="N02" sizes="(max-width: 760px) 90vw, 50vw" />
            <figcaption>
              <MapPin size={14} />
              Right here in Kandhla.
            </figcaption>
          </figure>
          <div>
            <Eyebrow>OUR SCHOOL, YOUR NEIGHBOURHOOD</Eyebrow>
            <h2>
              A familiar place.
              <br />A fresh <em>beginning.</em>
            </h2>
            <p>
              Get a feel for school life through photographs of our classrooms,
              courtyard, activities, and celebrations. Or start a conversation
              with the school office to plan a visit in person.
            </p>
            <div className="location-line">
              <MapPin size={21} />
              <span>
                Near Police Station, Kandhla
                <br />
                Shamli, Uttar Pradesh – 247775
              </span>
            </div>
            <div className="button-row">
              <Button to="/contact">Plan a school visit</Button>
              <TextLink to="/gallery">See our gallery</TextLink>
            </div>
          </div>
        </div>
      </section>
      <VisitBanner />
    </>
  );
}

export function Learning() {
  usePageMeta(
    "Learning at Pragati",
    "Explore classroom activities, student projects, creative work, sports, and shared experiences at Pragati Senior Secondary School in Kandhla.",
  );
  const details = [
    ["Drawing & activity work", "Shared classroom projects"],
    ["Science models", "Student presentations"],
    ["Art & craft", "Festivals & display activities"],
    ["Football & group games", "Outdoor participation"],
  ];
  return (
    <>
      <PageHero
        eyebrow="Learning at Pragati"
        title={
          <>
            Learning begins
            <br />
            with <em>“what if?”</em>
          </>
        }
        description="A question becomes an idea. An idea becomes something to try. Discover a few of the ways learning comes to life at Pragati."
        photo="N04"
        caption="Ideas are better when we explore them together."
      />
      <div className="learning-jumpbar">
        <nav className="container" aria-label="Explore learning areas">
          {learningAreas.map((item) => (
            <Link to={`#${item.id}`} key={item.id}>
              <span>{item.number}</span>
              {item.tag}
              <ArrowRight size={15} />
            </Link>
          ))}
        </nav>
      </div>
      <div className="learning-features">
        {learningAreas.map((area, i) => (
          <section
            className={`section learning-feature ${i % 2 ? "learning-feature-reverse" : ""}`}
            id={area.id}
            key={area.id}
          >
            <div className="container learning-feature-grid">
              <div className="learning-feature-photo">
                <Photo id={area.photo} sizes="(max-width: 760px) 90vw, 45vw" />
                <span className="learning-feature-number">{area.number}</span>
              </div>
              <div className="learning-feature-copy">
                <Eyebrow>{area.tag}</Eyebrow>
                <h2>
                  {area.title.split(" ").slice(0, -1).join(" ")}{" "}
                  <em>{area.title.split(" ").at(-1)}.</em>
                </h2>
                <p className="lead-paragraph">{area.short}</p>
                <p>{area.description}</p>
                <div className="activity-tags">
                  {details[i].map((tag) => (
                    <span key={tag}>
                      <Check size={13} />
                      {tag}
                    </span>
                  ))}
                </div>
                <TextLink
                  to={`/gallery?category=${encodeURIComponent(i === 0 || i === 1 ? "Learning" : i === 2 ? "Creativity" : "Sports & games")}`}
                >
                  Explore these moments
                </TextLink>
              </div>
            </div>
          </section>
        ))}
      </div>
      <section className="curriculum-note">
        <div className="container curriculum-note-inner">
          <BookOpen size={38} strokeWidth={1.15} />
          <div>
            <Eyebrow>A NOTE FOR PARENTS</Eyebrow>
            <h2>Questions about a specific class?</h2>
            <p>
              For the current class range, curriculum, subjects, and academic
              arrangements, please speak with our school office.
            </p>
          </div>
          <Button to="/contact" variant="outline">
            Let’s talk
          </Button>
        </div>
      </section>
      <VisitBanner />
    </>
  );
}

export function Admissions() {
  usePageMeta(
    "Admission enquiries",
    "Start a conversation about admissions at Pragati Senior Secondary School, Kandhla. Find contacts, visit guidance, an enquiry checklist, and answers for parents.",
  );
  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title={
          <>
            Big possibilities.
            <br />A simple <em>first step.</em>
          </>
        }
        description="Finding the right school starts with getting to know it. We welcome your questions and look forward to helping you explore Pragati."
        photo="N05"
        caption="Every new beginning starts with a little curiosity."
      >
        <div className="page-hero-actions">
          <Button href={school.primary.href}>
            <Phone size={16} />
            Speak with the school
          </Button>
          <WhatsAppLink message="Hello Pragati Senior Secondary School, I would like to enquire about admissions.">
            Ask on WhatsApp
          </WhatsAppLink>
          <span className="admissions-contact-note">
            Speak directly with the school. No online application needed.
          </span>
        </div>
      </PageHero>
      <section className="section admission-steps">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>LET’S START WITH A CONVERSATION</Eyebrow>
              <h2>
                Getting to know us,
                <br />
                <em>step by step.</em>
              </h2>
            </div>
            <p className="section-heading-text">
              A little guidance for your first enquiry. The school office will
              confirm the current admission process and availability.
            </p>
          </div>
          <div className="steps-grid">
            {[
              {
                icon: Phone,
                title: "Say hello",
                text: "Call or WhatsApp the school office. Share the class you are interested in and ask about current availability.",
              },
              {
                icon: MapPin,
                title: "Plan a visit",
                text: "Discuss a convenient time to meet, see the school, and ask the questions that matter to your family.",
              },
              {
                icon: FileCheck2,
                title: "Know the next steps",
                text: "Confirm the application process, documents, fee details, and important dates directly with the office.",
              },
            ].map((step, i) => (
              <article className="step-card" key={step.title}>
                <div className="step-top">
                  <span className="step-number">0{i + 1}</span>
                  <step.icon size={26} strokeWidth={1.3} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="enquiry-section">
        <div className="container enquiry-grid">
          <div>
            <Eyebrow light>A LITTLE PREPARATION HELPS</Eyebrow>
            <h2>
              Bring your questions.
              <br />
              We’ll start <em>there.</em>
            </h2>
            <p>
              Each family has different priorities. Use this checklist to make
              the most of your conversation with the school.
            </p>
            <DownloadChecklist />
          </div>
          <div className="enquiry-checklist">
            <div className="checklist-heading">
              <span>YOUR ENQUIRY CHECKLIST</span>
              <FileCheck2 size={23} />
            </div>
            {[
              "Current class availability and curriculum",
              "Admission dates and application process",
              "Documents to prepare",
              "Fee structure and payment arrangements",
              "School timings and plans for a visit",
            ].map((item, index) => (
              <label className="checklist-item" key={item}>
                <input type="checkbox" />
                <span className="custom-checkbox">
                  <Check size={12} />
                </span>
                <span>{item}</span>
              </label>
            ))}
            <p>
              Your checklist stays in this page. It is not submitted to the
              school.
            </p>
          </div>
        </div>
      </section>
      <section className="section faq-section" id="questions">
        <div className="container faq-grid">
          <div className="faq-intro">
            <Eyebrow>GOOD QUESTIONS</Eyebrow>
            <h2>
              A little clarity
              <br />
              for your <em>next step.</em>
            </h2>
            <p>
              Can’t find what you’re looking for? A quick call is the best way
              to get current, personal guidance.
            </p>
            <TextLink href={school.primary.href}>
              {school.primary.display}
            </TextLink>
          </div>
          <Faq items={admissionFaqs} />
        </div>
      </section>
      <VisitBanner
        heading={
          <>
            Your family.
            <br />
            Your questions. <em>Our welcome.</em>
          </>
        }
        text="The school office can help with availability, fees, documents, and arranging a visit."
        button="Get in touch"
        to="/contact"
      />
    </>
  );
}

export function Contact() {
  usePageMeta(
    "Contact & directions",
    "Contact Pragati Senior Secondary School, Kandhla, Shamli. Call +91 89095 13642 or +91 63966 86320, find directions, and plan a school visit.",
  );
  const [reason, setReason] = useState("Admissions");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const guidance = {
    Admissions:
      "Ask about current class availability, the admission process, required documents, and fees. The office can help you understand the next steps.",
    "A school visit":
      "Please call before travelling to discuss a convenient time. The school office can confirm opening hours and arrangements for your visit.",
    "General enquiries":
      "For school information, current notices, timings, or a question about an activity, please speak directly with the school office.",
  };
  async function copyNumber() {
    try {
      if (navigator.clipboard && window.isSecureContext)
        await navigator.clipboard.writeText(school.primary.display);
      else {
        const input = document.createElement("textarea");
        input.value = school.primary.display;
        input.style.position = "fixed";
        input.style.left = "-9999px";
        document.body.append(input);
        input.select();
        const success = document.execCommand("copy");
        input.remove();
        if (!success) throw new Error("Copy not available");
      }
      setCopied(true);
      setCopyError(false);
      setTimeout(() => setCopied(false), 3500);
    } catch {
      setCopyError(true);
    }
  }
  return (
    <>
      <PageHero
        eyebrow="Let’s connect"
        title={
          <>
            A good conversation.
            <br />A great <em>beginning.</em>
          </>
        }
        description="We’d love to help you get to know Pragati. Here’s how to reach us, find us, and take the next step."
        compact
      />
      <section className="contact-section">
        <div className="container contact-grid">
          <div className="contact-main">
            <Eyebrow>HOW CAN WE HELP?</Eyebrow>
            <h2>Let’s talk.</h2>
            <div
              className="contact-reasons"
              aria-label="Choose your enquiry topic"
            >
              {Object.keys(guidance).map((item) => (
                <button
                  key={item}
                  className={reason === item ? "active" : ""}
                  aria-pressed={reason === item}
                  onClick={() => setReason(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <p className="contact-guidance" aria-live="polite">
              {guidance[reason]}
            </p>
            <div className="contact-phones">
              <div>
                <span className="micro-label">
                  SCHOOL OFFICE · PRIMARY CONTACT
                </span>
                <a href={school.primary.href}>
                  <span>{school.primary.display}</span>
                  <span className="phone-circle">
                    <Phone size={21} strokeWidth={1.5} />
                  </span>
                </a>
              </div>
              <div className="contact-secondary">
                <span className="micro-label">ADDITIONAL CONTACT</span>
                <a href={school.secondary.href}>
                  <span>{school.secondary.display}</span>
                  <ArrowUpRight size={22} />
                </a>
              </div>
            </div>
            <div className="contact-whatsapp">
              <WhatsAppLink
                message={
                  reason === "A school visit"
                    ? "Hello Pragati Senior Secondary School, I would like to ask about arranging a school visit."
                    : reason === "Admissions"
                      ? "Hello Pragati Senior Secondary School, I would like to enquire about admissions."
                      : "Hello, I have a question for Pragati Senior Secondary School."
                }
              />
              <p>
                Opens a chat with our primary contact. You choose when to send.
              </p>
            </div>
            <div className="contact-save">
              <button onClick={copyNumber}>
                {copied ? <CheckCheck size={16} /> : <Copy size={16} />}
                <span aria-live="polite">
                  {copied ? "Number copied" : "Copy primary number"}
                </span>
              </button>
              <a href="/pragati-school-contact.vcf" download>
                <Download size={16} />
                Save school contact
              </a>
            </div>
            {copyError && (
              <p className="copy-error" role="status">
                Please select and copy this number: {school.primary.display}.
              </p>
            )}
            <p className="contact-disclaimer">
              <ShieldCheck size={15} />
              Enquiries are handled directly by the school. This website does
              not collect or submit application details.
            </p>
          </div>
          <aside className="visit-card">
            <span className="visit-card-icon">
              <MapPin size={28} strokeWidth={1.3} />
            </span>
            <Eyebrow>COME SAY HELLO</Eyebrow>
            <h2>
              Find us
              <br />
              in <em>Kandhla.</em>
            </h2>
            <address>
              Pragati Senior Secondary School
              <br />
              Near Police Station
              <br />
              Kandhla, Shamli
              <br />
              Uttar Pradesh – 247775, India
            </address>
            <div className="hours-block">
              <Clock3 size={20} strokeWidth={1.5} />
              <div>
                <strong>Monday–Saturday</strong>
                <span>8:30 AM – 2:00 PM</span>
                <small>
                  Listed hours · Sunday closed
                  <br />
                  Please call ahead to confirm your visit.
                </small>
              </div>
            </div>
            <Button
              href={school.map}
              target="_blank"
              rel="noreferrer"
              variant="outline"
            >
              Get directions
            </Button>
          </aside>
        </div>
      </section>
      <CampusMap />
      <section className="section contact-extra">
        <div className="container contact-extra-grid">
          <div>
            <Eyebrow>BEFORE YOU VISIT</Eyebrow>
            <h2>
              A little planning.
              <br />A warmer <em>welcome.</em>
            </h2>
          </div>
          <div>
            <p>
              Calling ahead helps you confirm the best time to visit and find
              out whether you should bring any documents. If you’re enquiring
              about admissions, our simple checklist is a useful starting point.
            </p>
            <DownloadChecklist />
            <TextLink to="/admissions#questions">Read admission FAQs</TextLink>
          </div>
        </div>
      </section>
    </>
  );
}

export function Privacy() {
  usePageMeta(
    "Privacy & site information",
    "How this informational school website works, including local interactions, external links, photographs, and contacting the school.",
  );
  return (
    <>
      <PageHero
        eyebrow="Site information"
        title={
          <>
            A little <em>transparency.</em>
          </>
        }
        description="How this website works, and a few helpful things to know."
        compact
      />
      <section className="section">
        <div className="container legal-content">
          <section>
            <span className="micro-label">01 / ABOUT THIS WEBSITE</span>
            <h2>Information, not an application portal.</h2>
            <p>
              This website introduces Pragati Senior Secondary School and shares
              school photographs, activity highlights, admission enquiry
              guidance, and contact information. Admissions, appointments, and
              current school arrangements must be confirmed directly with the
              school office.
            </p>
            <p>
              Activity post dates refer to when the school’s source posts were
              published, not necessarily the day every photograph was taken.
              Some photographs show past activities or earlier signage.
            </p>
          </section>
          <section>
            <span className="micro-label">02 / YOUR INFORMATION</span>
            <h2>Simple interactions. No enquiry submission.</h2>
            <p>
              The gallery filters, search fields, enquiry topic buttons, and
              checklist operate in your browser. They do not send an application
              or enquiry to the school. The checklist is not stored after you
              leave or reload the page.
            </p>
            <p>
              This website includes no advertising trackers, analytics scripts,
              or account system. Its hosting provider may process technical
              information such as IP addresses and request logs to deliver and
              protect the website.
            </p>
            <p>
              The downloadable checklist and contact card are generated or
              served as files; downloading them does not book a visit or notify
              the school.
            </p>
          </section>
          <section>
            <span className="micro-label">03 / EXTERNAL SERVICES</span>
            <h2>Links beyond this website.</h2>
            <p>
              WhatsApp, Google Maps directions, and school social-media links
              open third-party services. A WhatsApp link prepares a chat with
              the school; no message is sent until you choose to send it in
              WhatsApp. A phone link opens the calling app on a compatible
              device.
            </p>
            <p>
              The interactive map on our contact page is not loaded until you
              select “Load interactive map”. Loading it connects your browser to
              Google, which may process technical information and use cookies.
              These external services have their own privacy policies and may
              require sign-in. You can use the address and phone details without
              loading the map.
            </p>
          </section>
          <section>
            <span className="micro-label">04 / SCHOOL PHOTOGRAPHS</span>
            <h2>Real moments from school life.</h2>
            <p>
              The photographs used here are from this school’s public activity
              collections. If you have a question or concern about a photograph
              or information on this website, please contact the school office.
            </p>
            <TextLink href={school.primary.href}>
              {school.primary.display}
            </TextLink>
          </section>
        </div>
      </section>
    </>
  );
}

export function NotFound() {
  usePageMeta(
    "Page not found",
    "The page you are looking for could not be found. Return to Pragati Senior Secondary School’s home page.",
  );
  return (
    <section className="not-found section">
      <div className="container">
        <span className="not-found-number">404</span>
        <Eyebrow>A LITTLE DETOUR</Eyebrow>
        <h1>
          Let’s find our
          <br />
          way <em>back.</em>
        </h1>
        <p>That page isn’t here. There’s plenty more to discover.</p>
        <Button to="/">Back to our school</Button>
      </div>
    </section>
  );
}
