'use client'

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSiteLocale } from "@/components/LocaleProvider";
import MotionAwareHeroImage from "@/components/MotionAwareHeroImage";
import { useSiteTheme, type SiteTheme } from "@/components/SiteChrome";

type View = "public" | "writer" | "admin";
type Locale = "en" | "rw" | "fr";

const copy = {
  en: {
    nav: ["Entertainment", "Music", "Artists", "Movies", "Culture", "Sports", "Events"],
    categories: ["Celebrity", "New releases", "Film & TV", "Fashion", "Nightlife", "Lifestyle"],
    breaking: "BREAKING",
    breakingText:
      "Kigali’s biggest music weekend announces a new wave of Rwandan and African artists",
    kicker: "KIGALI · RWANDA · AFRICA · THE WORLD",
    hero: ["Your world.", "Your stories.", "Always loaded."],
    intro:
      "The definitive destination for entertainment, music, film, culture and the people moving Rwanda forward.",
    explore: "Explore latest stories",
    discover: "Discover entertainment",
    top: "Top entertainment",
    matters: "What everyone is talking about",
    desk: "Entertainment desk",
    latest: "Freshly loaded",
    all: "View all",
    culture: "Culture, without borders",
    property: "Exceptional places, considered",
    subscribe: "Subscribe",
  },
  rw: {
    nav: ["Imyidagaduro", "Umuziki", "Abahanzi", "Filime", "Umuco", "Siporo", "Ibirori"],
    categories: [
      "Ibyamamare",
      "Indirimbo nshya",
      "Filime na TV",
      "Imideli",
      "Ubuzima bw’ijoro",
      "Imibereho",
    ],
    breaking: "BIKOMEYE",
    breakingText:
      "Iserukiramuco rikomeye rya Kigali ryatangaje abahanzi bashya bo mu Rwanda no muri Afurika",
    kicker: "KIGALI · U RWANDA · AFURIKA · ISI",
    hero: ["Isi yawe.", "Inkuru zawe.", "Buri gihe zuzuye."],
    intro:
      "Ahantu ha mbere h’amakuru y’imyidagaduro, umuziki, filime, umuco n’abantu bateza u Rwanda imbere.",
    explore: "Reba inkuru nshya",
    discover: "Menya imyidagaduro",
    top: "Imyidagaduro ikomeye",
    matters: "Ibyo abantu bose bavuga",
    desk: "Ku meza y’imyidagaduro",
    latest: "Inkuru nshya",
    all: "Reba byose",
    culture: "Umuco utagira imipaka",
    property: "Ahantu heza ho kuba",
    subscribe: "Iyandikishe",
  },
  fr: {
    nav: ["Divertissement", "Musique", "Artistes", "Cinéma", "Culture", "Sport", "Événements"],
    categories: [
      "Célébrités",
      "Nouveautés",
      "Cinéma et TV",
      "Mode",
      "Vie nocturne",
      "Art de vivre",
    ],
    breaking: "À LA UNE",
    breakingText:
      "Le plus grand week-end musical de Kigali dévoile une nouvelle vague d’artistes rwandais et africains",
    kicker: "KIGALI · RWANDA · AFRIQUE · LE MONDE",
    hero: ["Votre monde.", "Vos histoires.", "Toujours chargé."],
    intro:
      "La destination incontournable du divertissement, de la musique, du cinéma, de la culture et des talents qui font avancer le Rwanda.",
    explore: "Voir les dernières histoires",
    discover: "Découvrir le divertissement",
    top: "Divertissement à la une",
    matters: "Ce dont tout le monde parle",
    desk: "La rédaction divertissement",
    latest: "Fraîchement publié",
    all: "Tout voir",
    culture: "La culture sans frontières",
    property: "Des lieux d’exception",
    subscribe: "S’abonner",
  },
};

function useKigaliLive() {
  const [now, setNow] = useState<Date | null>(null);
  const [weather, setWeather] = useState<{ temp: number; label: string } | null>(null);
  useEffect(() => {
    setNow(new Date());
    const clockTimer = window.setInterval(() => setNow(new Date()), 1000);
    const loadWeather = () =>
      fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=-1.94995&longitude=30.05885&current=temperature_2m,weather_code&timezone=Africa%2FKigali",
      )
        .then((response) => response.json())
        .then((data) => {
          const code = data.current.weather_code as number;
          const label =
            code === 0
              ? "Clear"
              : code <= 3
                ? "Partly cloudy"
                : code <= 48
                  ? "Cloudy or foggy"
                  : code <= 67
                    ? "Rain"
                    : code <= 77
                      ? "Snow"
                      : code <= 86
                        ? "Showers"
                        : "Thunderstorms";
          setWeather({ temp: Math.round(data.current.temperature_2m), label });
        })
        .catch(() => setWeather(null));
    loadWeather();
    const weatherTimer = window.setInterval(loadWeather, 600000);
    return () => {
      window.clearInterval(clockTimer);
      window.clearInterval(weatherTimer);
    };
  }, []);
  return { now, weather };
}
type IconName =
  | "arrow"
  | "bell"
  | "bookmark"
  | "calendar"
  | "chart"
  | "check"
  | "chevron"
  | "close"
  | "eye"
  | "file"
  | "globe"
  | "home"
  | "menu"
  | "moon"
  | "more"
  | "plus"
  | "search"
  | "settings"
  | "sun"
  | "users";

const paths: Record<IconName, React.ReactNode> = {
  arrow: (
    <>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </>
  ),
  bookmark: <path d="M6 3h12v18l-6-4-6 4V3Z" />,
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 11h18" />
    </>
  ),
  chart: (
    <>
      <path d="M4 19V9M10 19V4M16 19v-7M22 19H2" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  close: (
    <>
      <path d="m6 6 12 12M18 6 6 18" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  file: (
    <>
      <path d="M6 2h8l4 4v16H6zM14 2v5h5" />
      <path d="M9 13h6M9 17h6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  ),
  home: (
    <>
      <path d="m3 11 9-8 9 8" />
      <path d="M5 10v11h14V10M9 21v-7h6v7" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  moon: <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" />,
  more: (
    <>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H3v-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6V3h4v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </>
  ),
};

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

const stories = [
  {
    category: "Rwanda",
    title: "Kigali’s next chapter is being written in public spaces",
    slug: "kigali-nightlife-finds-its-new-rhythm",
    time: "12 min ago",
    image:
      "https://images.unsplash.com/photo-1576485290814-1c72aa4bbb8e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    category: "Business",
    title: "Rwanda’s creative economy enters a confident new era",
    slug: "rwandan-artists-shaping-east-african-sound",
    time: "34 min ago",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85",
  },
  {
    category: "Culture",
    title: "The makers keeping Imigongo art alive for a new generation",
    slug: "imigongo-art-new-generation",
    time: "1 hr ago",
    image:
      "https://images.unsplash.com/photo-1577702312706-e23ff063064f?auto=format&fit=crop&w=1000&q=85",
  },
  {
    category: "Africa",
    title: "A continental generation building beyond borders",
    slug: "kigali-nightlife-finds-its-new-rhythm",
    time: "2 hrs ago",
    image:
      "https://images.unsplash.com/photo-1489493512598-d08130f49bea?auto=format&fit=crop&w=1000&q=85",
  },
];

const latest = [
  ["Music", "A new generation of Rwandan artists takes the global stage", "rwandan-artists-shaping-east-african-sound"],
  ["Film & TV", "Inside the productions changing Rwanda’s screen culture", "filime-nyarwanda-zikomeje-kwigaragaza"],
  ["Culture", "The makers keeping Imigongo art alive", "imigongo-art-new-generation"],
  ["Fashion", "Rwandan fashion is shaping its own identity", "mode-rwandaise-propre-identite"],
];

const properties = [
  {
    location: "Nyarutarama, Gasabo",
    title: "Contemporary hillside residence",
    slug: "contemporary-hillside-residence-nyarutarama",
    price: "RWF 480M",
    detail: "4 beds · 4 baths · 420 m²",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    location: "Rebero, Kicukiro",
    title: "City-view family villa",
    slug: "city-view-family-villa-rebero",
    price: "RWF 2.4M / mo",
    detail: "5 beds · 3 baths · 350 m²",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85",
  },
  {
    location: "Kibagabaga, Gasabo",
    title: "Light-filled modern apartment",
    slug: "light-filled-apartment-kibagabaga",
    price: "RWF 195M",
    detail: "3 beds · 2 baths · 168 m²",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=85",
  },
];

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand ${compact ? "brand-compact" : ""}`}>
      <Image src="/assets/kigali-loaded-logo.jpg" alt="Kigali Loaded" width={720} height={720} unoptimized />
      <span>
        <strong>KIGALI</strong>
        <b>LOADED</b>
      </span>
    </div>
  );
}

function PublicHeader({
  theme,
  setTheme,
  setSearchOpen,
  setView,
  locale,
  setLocale,
}: {
  theme: SiteTheme;
  setTheme: (v: SiteTheme) => void;
  setSearchOpen: (v: boolean) => void;
  setView: (v: View) => void;
  locale: Locale;
  setLocale: (v: Locale) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { now, weather } = useKigaliLive();
  const c = copy[locale];
  const localeCode = locale === "rw" ? "rw-RW" : locale === "fr" ? "fr-FR" : "en-GB";
  const date = now
    ? new Intl.DateTimeFormat(localeCode, {
        timeZone: "Africa/Kigali",
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
      }).format(now)
    : "Kigali local date";
  const time = now
    ? new Intl.DateTimeFormat("en-US", {
        timeZone: "Africa/Kigali",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now)
    : "--:--:--";
  return (
    <>
      <div className="topline">
        <div className="shell flex-between">
          <span className="live-clock">
            <b>{date}</b>
            <i />
            {time} CAT
          </span>
          <span className="weather-live">
            <span className="weather-icon">◐</span>Kigali ·{" "}
            {weather ? `${weather.temp}°C · ${weather.label}` : "Updating live weather…"}
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="shell nav-row">
          <button
            className="mobile-trigger"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Icon name="menu" />
          </button>
          <a href="#top" aria-label="Kigali Loaded home">
            <Logo />
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            {c.nav.map((item, index) => (
              <a key={item} href={index === 6 ? "#events" : index === 4 ? "#culture" : "#latest"}>
                {item}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <label className="language">
              <Icon name="globe" size={17} />
              <select
                aria-label="Language"
                value={locale}
                onChange={(e) => setLocale(e.target.value as Locale)}
              >
                <option value="en">EN</option>
                <option value="rw">RW</option>
                <option value="fr">FR</option>
              </select>
            </label>
            <button
              className="icon-btn"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              aria-label="Toggle theme"
            >
              <Icon name={theme === "light" ? "moon" : "sun"} />
            </button>
            <button
              className="icon-btn search-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
            >
              <Icon name="search" />
            </button>
          </div>
        </div>
        <div className="category-row">
          <div className="shell">
            <span className="live-dot">LIVE</span>
            {c.categories.map((item) => (
              <a key={item} href="#latest">
                {item}
              </a>
            ))}
          </div>
        </div>
      </header>
      {menuOpen && (
        <div className="drawer-backdrop" onClick={() => setMenuOpen(false)}>
          <aside className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="flex-between">
              <Logo compact />
              <button className="icon-btn" onClick={() => setMenuOpen(false)}>
                <Icon name="close" />
              </button>
            </div>
            <nav>
              {c.nav.map((x) => (
                <a key={x} href="#latest" onClick={() => setMenuOpen(false)}>
                  {x}
                  <Icon name="chevron" />
                </a>
              ))}
            </nav>
            <button
              className="btn btn-yellow"
              onClick={() => {
                setMenuOpen(false);
                setView("writer");
              }}
            >
              Newsroom access
            </button>
          </aside>
        </div>
      )}
    </>
  );
}

function StoryCard({ story, large = false }: { story: (typeof stories)[0]; large?: boolean }) {
  return (
    <a href={`/articles/${story.slug}`} className={`story-card ${large ? "story-large" : ""}`}>
      <Image src={story.image} alt="" width={1200} height={800} sizes={large ? "(max-width: 820px) 100vw, 65vw" : "(max-width: 820px) 100vw, 32vw"} unoptimized />
      <div className="story-overlay" />
      <div className="story-copy">
        <span className="eyebrow">{story.category}</span>
        <h3>{story.title}</h3>
        <p>{story.time} · By Kigali Loaded Desk</p>
      </div>
    </a>
  );
}

function SectionTitle({
  eyebrow,
  title,
  action = "View all",
}: {
  eyebrow?: string;
  title: string;
  action?: string;
}) {
  return (
    <div className="section-title">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
      </div>
      <button>
        {action}
        <Icon name="arrow" size={17} />
      </button>
    </div>
  );
}

function PublicSite(props: {
  theme: SiteTheme;
  setTheme: (v: SiteTheme) => void;
  setSearchOpen: (v: boolean) => void;
  setView: (v: View) => void;
  locale: Locale;
  setLocale: (v: Locale) => void;
  siteSettings?: SiteContactSettings;
}) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const c = copy[props.locale];
  return (
    <div id="top">
      <PublicHeader {...props} />
      <div className="breaking">
        <div className="shell">
          <b>{c.breaking}</b>
          <div className="ticker">
            <span>{c.breakingText}</span>
          </div>
          <span className="ticker-time">4m ago</span>
        </div>
      </div>
      <main>
        <section className="hero">
          <MotionAwareHeroImage
            className="hero-image"
            alt="Kigali Convention Centre illuminated at night"
          />
          <div className="hero-shade" />
          <div className="hero-grid" />
          <div className="shell hero-content">
            <p className="hero-kicker">
              <span /> {c.kicker}
            </p>
            <h1>
              {c.hero[0]}
              <br />
              {c.hero[1]}
              <br />
              <em>{c.hero[2]}</em>
            </h1>
            <p className="hero-intro">{c.intro}</p>
            <div className="hero-actions">
              <a href="#latest" className="btn btn-yellow">
                {c.explore} <Icon name="arrow" />
              </a>
              <a href="#culture" className="btn btn-ghost">
                {c.discover}
              </a>
            </div>
          </div>
          <div className="hero-word">
            <span>NOW LOADING</span>
            <strong>AMAKURU</strong>
          </div>
          <div className="scroll-cue">
            <span /> SCROLL TO DISCOVER
          </div>
        </section>

        <section className="section shell" id="latest">
          <SectionTitle eyebrow={c.top} title={c.matters} action={c.all} />
          <div className="featured-grid">
            <StoryCard story={stories[0]} large />
            <div className="featured-side">
              {stories.slice(1).map((s) => (
                <StoryCard key={s.title} story={s} />
              ))}
            </div>
          </div>
        </section>

        <section className="latest-band">
          <div className="shell latest-layout">
            <div>
              <SectionTitle eyebrow={c.desk} title={c.latest} action={c.all} />
              {latest.map(([cat, title, slug], i) => (
                <a className="latest-row" href={`/articles/${slug}`} key={title}>
                  <span className="latest-number">0{i + 1}</span>
                  <div>
                    <span className="eyebrow">{cat}</span>
                    <h3>{title}</h3>
                    <p>{12 + i * 9} min ago · 4 min read</p>
                  </div>
                  <span className="icon-btn" aria-hidden="true">
                    <Icon name="arrow" />
                  </span>
                </a>
              ))}
            </div>
            <aside className="most-read">
              <span className="eyebrow">Today</span>
              <h2>Most read</h2>
              {[
                ["Why Kigali’s night economy is having a moment", "kigali-nightlife-finds-its-new-rhythm"],
                ["The future of African fashion is already here", "mode-rwandaise-propre-identite"],
                ["The films putting Kigali on the regional map", "filime-nyarwanda-zikomeje-kwigaragaza"],
                ["Rwandan artists shaping East Africa’s sound", "rwandan-artists-shaping-east-african-sound"],
              ].map(([title, slug], i) => (
                <a className="ranked" href={`/articles/${slug}`} key={title}>
                  <strong>{i + 1}</strong>
                  <p>
                    {title}
                    <span>{[18, 14, 11, 9][i]}K reads</span>
                  </p>
                </a>
              ))}
            </aside>
          </div>
        </section>

        <section className="section shell" id="culture">
          <SectionTitle eyebrow="Arts & life" title={c.culture} action={c.all} />
          <div className="culture-grid">
            <a className="culture-lead" href="/articles/mode-rwandaise-propre-identite">
              <Image
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85"
                alt="Rwandan fashion and creative culture"
                width={1200}
                height={800}
                unoptimized
              />
              <div>
                <span className="eyebrow">Style & identity</span>
                <h2>The new visual language of Rwanda’s creative generation</h2>
                <p>Across fashion, film and visual art, a new confidence is taking shape.</p>
                <span className="text-link">
                  Read the story <Icon name="arrow" />
                </span>
              </div>
            </a>
            <article className="quote-card">
              <span className="quote-mark">“</span>
              <p>We are not waiting to be discovered. We are building the culture in real time.</p>
              <div>
                <strong>Ariane Umutoni</strong>
                <span>Multidisciplinary artist</span>
              </div>
            </article>
            <a className="mini-editorial" href="/articles/kigali-nightlife-finds-its-new-rhythm">
              <Image
                src="https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=800&q=85"
                alt="A live cultural event"
                width={800}
                height={800}
                unoptimized
              />
              <span className="eyebrow">Weekend</span>
              <h3>What to see, hear and experience in Kigali this week</h3>
            </a>
          </div>
        </section>

        <section className="music-section" id="music">
          <div className="shell">
            <SectionTitle eyebrow="Loaded sound" title="Music in motion" action="Explore music" />
            <div className="music-grid">
              <div className="album-art">
                <Image
                  src="https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1000&q=85"
                  alt="Live musician performing on stage"
                  width={1000}
                  height={1000}
                  unoptimized
                />
                <button className="play" aria-label="Play">
                  ▶
                </button>
              </div>
              <div className="music-copy">
                <span className="eyebrow yellow">New release</span>
                <h2>
                  A new pulse
                  <br />
                  from Kigali
                </h2>
                <p>
                  Producer-led collectives are reshaping the sound of East Africa, blending
                  tradition with the restless energy of a city in motion.
                </p>
                <div className="track">
                  <span>01</span>
                  <b>City Lights</b>
                  <em>03:42</em>
                </div>
                <div className="track">
                  <span>02</span>
                  <b>Amarembo</b>
                  <em>04:08</em>
                </div>
                <div className="track">
                  <span>03</span>
                  <b>Tomorrow, Kigali</b>
                  <em>03:19</em>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section shell" id="properties">
          <SectionTitle eyebrow="Kigali Loaded homes" title={c.property} action={c.all} />
          <p className="section-intro">
            Curated property opportunities across Kigali. Open any listing to see its complete
            information, images and verified contact details.
          </p>
          <div className="property-grid">
            {properties.map((p, i) => (
              <a className="property-card" href={`/properties/${p.slug}`} key={p.title}>
                <div className="property-image">
                  <Image src={p.image} alt={p.title} width={1000} height={700} unoptimized />
                  <span className="property-badge">{i === 1 ? "For rent" : "For sale"}</span>
                  <span aria-hidden="true">
                    <Icon name="bookmark" />
                  </span>
                </div>
                <div className="property-copy">
                  <span>{p.location}</span>
                  <h3>{p.title}</h3>
                  <p>{p.detail}</p>
                  <strong>{p.price}</strong>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="events shell" id="events">
          <div>
            <span className="eyebrow">Upcoming</span>
            <h2>Kigali, live</h2>
            <p>Concerts, conversations, exhibitions and experiences worth showing up for.</p>
            <a href="#events" className="btn btn-dark">
              Explore all events <Icon name="arrow" />
            </a>
          </div>
          <div className="event-list">
            {[
              ["28", "AUG", "Kigali Jazz Junction", "Camp Kigali · 18:00"],
              ["05", "SEP", "Rwanda Design Week", "Kigali Conference Centre · 09:00"],
              ["12", "SEP", "East Africa Film Forum", "Canal Olympia · 16:30"],
            ].map((e) => (
              <article key={e[2]}>
                <div className="date">
                  <strong>{e[0]}</strong>
                  <span>{e[1]}</span>
                </div>
                <div>
                  <h3>{e[2]}</h3>
                  <p>{e[3]}</p>
                </div>
                <Icon name="arrow" />
              </article>
            ))}
          </div>
        </section>

        <section className="newsletter">
          <div className="shell newsletter-inner">
            <div>
              <span className="eyebrow yellow">The daily briefing</span>
              <h2>
                Understand more.
                <br />
                Start informed.
              </h2>
            </div>
            <div>
              <p>
                Essential entertainment news and cultural perspective from Kigali, delivered every
                weekday morning.
              </p>
              {subscribed ? (
                <div className="success">
                  <Icon name="check" /> You’re on the list. Murakoze!
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (email) setSubscribed(true);
                  }}
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    aria-label="Email address"
                  />
                  <button className="btn btn-yellow">
                    {c.subscribe} <Icon name="arrow" />
                  </button>
                </form>
              )}
              <small>By subscribing, you agree to our privacy policy.</small>
            </div>
          </div>
        </section>
      </main>
      <Footer siteSettings={props.siteSettings} />
    </div>
  );
}

type SiteContactSettings = {
  slogan?: string | null;
  copyright?: string | null;
  developerCredit?: string | null;
  phoneNumbers?: Array<{ label?: string | null; number?: string | null }> | null;
  emailAddresses?: Array<{ label?: string | null; email?: string | null }> | null;
  socialLinks?: Array<{ platform?: string | null; url?: string | null; handle?: string | null }> | null;
};

function Footer({ siteSettings }: { siteSettings?: SiteContactSettings }) {
  const phones = siteSettings?.phoneNumbers ?? [];
  const emails = siteSettings?.emailAddresses ?? [];
  const socials = siteSettings?.socialLinks ?? [];
  return (
    <footer>
      <div className="shell footer-grid">
        <div>
          <Logo />
          <p className="footer-slogan">
            {siteSettings?.slogan ?? "Kigali. Rwanda. Africa. The World."}
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <a href="#latest">Rwanda</a>
          <a href="#latest">Africa</a>
          <a href="#music">Entertainment</a>
          <a href="#properties">Real estate</a>
        </div>
        <div>
          <h4>Company</h4>
          <a href="#top">About us</a>
          <a href="#top">Contact</a>
          <a href="#top">Advertise</a>
          <a href="#top">Editorial policy</a>
        </div>
        <div>
          <h4>Newsroom</h4>
          <p>{phones.length ? phones.map((item) => <span key={item.number}>{item.number}<br /></span>) : "+250 788 000 210"}</p>
          {emails.length ? emails.map((item) => <a key={item.email} href={`mailto:${item.email}`}>{item.email}</a>) : <a href="mailto:hello@kigaliloaded.rw">hello@kigaliloaded.rw</a>}
          <div className="footer-socials">{socials.map((item) => <a href={item.url ?? "#"} key={item.platform} target="_blank" rel="noreferrer">{item.platform}</a>)}</div>
          <a className="footer-login" href="/login">Staff access</a>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>{siteSettings?.copyright ?? "© 2025 Kigali Loaded. All rights reserved."}</span>
        <span>{siteSettings?.developerCredit ?? "Developed by Mukamyi Izere Arcange"}</span>
      </div>
    </footer>
  );
}

function SearchOverlay({ close }: { close: () => void }) {
  const [query, setQuery] = useState("");
  return (
    <div className="search-overlay">
      <div className="search-head shell">
        <Logo compact />
        <button className="close-search" onClick={close}>
          <Icon name="close" /> Close
        </button>
      </div>
      <div className="search-body shell">
        <span className="eyebrow">Search Kigali Loaded</span>
        <div className="big-search">
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What are you looking for?"
          />
          <Icon name="search" size={34} />
        </div>
        {query ? (
          <div className="search-results">
            <p>Showing suggested results for “{query}”</p>
            {latest.slice(0, 3).map(([cat, title]) => (
              <button key={title}>
                <span>{cat}</span>
                {title}
                <Icon name="arrow" />
              </button>
            ))}
          </div>
        ) : (
          <div className="search-suggestions">
            <p>Trending searches</p>
            {["Kigali", "Rwanda economy", "Amavubi", "New music"].map((x, i) => (
              <button key={x}>
                <span>0{i + 1}</span>
                {x}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const writerNav: [IconName, string][] = [
  ["home", "Overview"],
  ["plus", "Write article"],
  ["file", "My articles"],
  ["file", "Drafts"],
  ["eye", "Pending review"],
  ["check", "Published"],
  ["bell", "Notifications"],
  ["users", "My profile"],
];
const adminNav: [IconName, string][] = [
  ["home", "Overview"],
  ["chart", "Analytics"],
  ["users", "Writers"],
  ["file", "News management"],
  ["home", "Real estate"],
  ["bell", "Comments & contacts"],
  ["bookmark", "Advertisements"],
  ["file", "Newsletter"],
  ["eye", "Audit logs"],
  ["chart", "System health"],
  ["settings", "Website settings"],
];

const dashboardLabels: Record<Locale, Record<string, string>> = {
  en: {},
  rw: {
    Overview: "Incamake",
    "Write article": "Andika inkuru",
    "My articles": "Inkuru zanjye",
    Drafts: "Inyandiko",
    "Pending review": "Zitegereje gusuzumwa",
    Published: "Zasohotse",
    Notifications: "Amatangazo",
    "My profile": "Umwirondoro wanjye",
    Analytics: "Imibare",
    Writers: "Abanditsi",
    "News management": "Gucunga inkuru",
    "Real estate": "Imitungo",
    "Comments & contacts": "Ibitekerezo n’ubutumwa",
    Advertisements: "Kwamamaza",
    Newsletter: "Ibaruwa y’amakuru",
    "Audit logs": "Amateka y’ibikorwa",
    "System health": "Imikorere ya sisitemu",
    "Website settings": "Igenamiterere",
  },
  fr: {
    Overview: "Vue d’ensemble",
    "Write article": "Rédiger un article",
    "My articles": "Mes articles",
    Drafts: "Brouillons",
    "Pending review": "En attente",
    Published: "Publiés",
    Notifications: "Notifications",
    "My profile": "Mon profil",
    Analytics: "Analytique",
    Writers: "Rédacteurs",
    "News management": "Gestion des contenus",
    "Real estate": "Immobilier",
    "Comments & contacts": "Commentaires et contacts",
    Advertisements: "Publicités",
    Newsletter: "Infolettre",
    "Audit logs": "Journal d’audit",
    "System health": "État du système",
    "Website settings": "Paramètres du site",
  },
};

function dashboardLabel(locale: Locale, label: string) {
  return dashboardLabels[locale][label] || label;
}

function DashboardShell({
  role,
  setView,
  locale,
  setLocale,
}: {
  role: "writer" | "admin";
  setView: (v: View) => void;
  locale: Locale;
  setLocale: (v: Locale) => void;
}) {
  const nav = role === "writer" ? writerNav : adminNav;
  const [active, setActive] = useState("Overview");
  const [sideOpen, setSideOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  return (
    <div className="dashboard">
      <aside className={`dash-sidebar ${sideOpen ? "open" : ""}`}>
        <div className="dash-logo">
          <Logo compact />
          <button className="mobile-close" onClick={() => setSideOpen(false)}>
            <Icon name="close" />
          </button>
        </div>
        <div className="workspace-label">
          {role === "admin"
            ? locale === "rw"
              ? "IKIGO CY’UBUYOBOZI"
              : locale === "fr"
                ? "CENTRE D’ADMINISTRATION"
                : "ADMIN CONTROL CENTRE"
            : locale === "rw"
              ? "ICYUMBA CY’ABANDITSI"
              : locale === "fr"
                ? "SALLE DE RÉDACTION"
                : "WRITER NEWSROOM"}
        </div>
        <nav>
          {nav.map(([icon, item]) => (
            <button
              key={item}
              className={active === item ? "active" : ""}
              onClick={() => {
                setActive(item);
                setSideOpen(false);
              }}
            >
              <Icon name={icon} />
              {dashboardLabel(locale, item)}
              {item === "Pending review" && <span className="nav-count">6</span>}
            </button>
          ))}
        </nav>
        {role === "writer" && (
          <div className="permission-card">
            <span>
              <Icon name="home" /> PROPERTY ACCESS
            </span>
            <b>Enabled</b>
            <p>You can create and manage real estate listings.</p>
          </div>
        )}
        <button className="back-site" onClick={() => setView("public")}>
          <Icon name="arrow" />{" "}
          {locale === "rw"
            ? "Reba urubuga"
            : locale === "fr"
              ? "Voir le site public"
              : "View public website"}
        </button>
      </aside>
      <div className="dash-main">
        <header className="dash-header">
          <button className="dash-menu" onClick={() => setSideOpen(true)}>
            <Icon name="menu" />
          </button>
          <div className="dash-search">
            <Icon name="search" />
            <input placeholder="Search anything…" />
          </div>
          <div className="dash-tools">
            <label className="dash-language">
              <Icon name="globe" size={15} />
              <select
                value={locale}
                onChange={(event) => setLocale(event.target.value as Locale)}
                aria-label="Dashboard language"
              >
                <option value="en">English</option>
                <option value="rw">Kinyarwanda</option>
                <option value="fr">Français</option>
              </select>
            </label>
            <button className="icon-btn">
              <Icon name="bell" />
              <i />
            </button>
            <div className="dash-user">
              <div>{role === "admin" ? "AI" : "UM"}</div>
              <span>
                <b>{role === "admin" ? "Aline Irakoze" : "Uwase Marie"}</b>
                <small>{role === "admin" ? "Super administrator" : "Senior writer"}</small>
              </span>
              <Icon name="chevron" size={15} />
            </div>
          </div>
        </header>
        <main className="dash-content">
          {active === "Overview" ? (
            role === "admin" ? (
              <AdminOverview onCreate={() => setCreating(true)} locale={locale} />
            ) : (
              <WriterOverview setActive={setActive} locale={locale} />
            )
          ) : (
            <ManagementPage
              role={role}
              title={active}
              displayTitle={dashboardLabel(locale, active)}
              onCreate={() => setCreating(true)}
            />
          )}
        </main>
      </div>
      {creating && <CreateModal role={role} close={() => setCreating(false)} />}
    </div>
  );
}

function WriterOverview({ setActive, locale }: { setActive: (v: string) => void; locale: Locale }) {
  const { now } = useKigaliLive();
  const today = now
    ? new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Kigali",
        weekday: "long",
        day: "2-digit",
        month: "long",
      }).format(now)
    : "Kigali local date";
  return (
    <>
      <div className="dash-title">
        <div>
          <span className="eyebrow">{today}</span>
          <h1>
            {locale === "rw"
              ? "Mwaramutse, Marie."
              : locale === "fr"
                ? "Bonjour, Marie."
                : "Good morning, Marie."}
          </h1>
          <p>
            {locale === "rw"
              ? "Dore ibiri kubera mu kazi kawe uyu munsi."
              : locale === "fr"
                ? "Voici l’activité de votre rédaction aujourd’hui."
                : "Here’s what’s happening with your work today."}
          </p>
        </div>
        <button className="btn btn-blue" onClick={() => setActive("Write article")}>
          <Icon name="plus" /> Write a new article
        </button>
      </div>
      <div className="stats-grid writer-stats">
        {[
          ["24", "Published articles", "+3 this month"],
          ["6", "Pending review", "2 updated today"],
          ["11", "Drafts", "4 need attention"],
          ["128K", "Total story reads", "+18% this month"],
        ].map((s, i) => (
          <div className="stat-card" key={s[1]}>
            <div className={`stat-icon c${i}`}>
              <Icon name={i === 3 ? "eye" : "file"} />
            </div>
            <span>{s[1]}</span>
            <strong>{s[0]}</strong>
            <small>{s[2]}</small>
          </div>
        ))}
      </div>
      <div className="dash-two-col">
        <div className="panel">
          <div className="panel-title">
            <div>
              <h2>Continue writing</h2>
              <p>Your most recent drafts</p>
            </div>
            <button>View drafts</button>
          </div>
          {[
            ["Inside Kigali’s new creative district", "Culture", "68%"],
            ["How women founders are changing fintech", "Business", "42%"],
            ["Amavubi’s road to the next qualifier", "Sports", "24%"],
          ].map((x) => (
            <article className="draft-row" key={x[0]}>
              <div className="draft-thumb" />
              <div>
                <span>{x[1]}</span>
                <h3>{x[0]}</h3>
                <div className="progress">
                  <i style={{ width: x[2] }} />
                </div>
                <small>{x[2]} complete · Edited 2h ago</small>
              </div>
              <button>
                <Icon name="chevron" />
              </button>
            </article>
          ))}
        </div>
        <div className="panel activity">
          <div className="panel-title">
            <div>
              <h2>Recent activity</h2>
              <p>Updates from your editorial team</p>
            </div>
          </div>
          {[
            ["check", "Your article was published", "Kigali’s next chapter…", "18 min"],
            ["file", "Editor left feedback", "Creative economy enters…", "2 hr"],
            ["eye", "Article is under review", "Inside the startups…", "Yesterday"],
            ["check", "Property listing approved", "Nyarutarama residence", "Mon"],
          ].map(([icon, a, b, t]) => (
            <div className="activity-row" key={b}>
              <span>
                <Icon name={icon as IconName} />
              </span>
              <p>
                <b>{a}</b>
                {b}
              </p>
              <small>{t}</small>
            </div>
          ))}
        </div>
      </div>
      <WriterInsights />
    </>
  );
}

function WriterInsights() {
  return (
    <div className="writer-insights">
      <section className="panel performance-card">
        <div className="panel-title">
          <div>
            <h2>Story performance</h2>
            <p>Audience response over the last 30 days</p>
          </div>
          <span className="insight-up">+18.4%</span>
        </div>
        <div className="performance-body">
          <div className="performance-total">
            <span>Total engaged readers</span>
            <strong>96,842</strong>
            <small>Average read time · 4m 18s</small>
          </div>
          <div className="mini-bars">
            {[42, 58, 47, 71, 63, 86, 76, 92, 81, 96, 88, 100].map((height, index) => (
              <i key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
        <div className="story-metrics">
          <span>
            <b>72%</b> Completion rate
          </span>
          <span>
            <b>8.4K</b> Shares
          </span>
          <span>
            <b>3.2K</b> Saves
          </span>
        </div>
      </section>
      <section className="panel editorial-calendar">
        <div className="panel-title">
          <div>
            <h2>Editorial calendar</h2>
            <p>Your upcoming deadlines</p>
          </div>
          <button>Open calendar</button>
        </div>
        {[
          ["TODAY", "17:00", "Kigali nightlife photo essay", "Final edit"],
          ["TOMORROW", "10:30", "Interview: Bruce Melodie", "Interview"],
          ["FRI 23", "14:00", "Weekend culture guide", "Draft due"],
        ].map((item) => (
          <article key={item[2]}>
            <div>
              <b>{item[0]}</b>
              <span>{item[1]}</span>
            </div>
            <p>
              {item[2]}
              <small>{item[3]}</small>
            </p>
            <button>
              <Icon name="more" />
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}

function AdminOverview({ onCreate, locale }: { onCreate: () => void; locale: Locale }) {
  return (
    <>
      <div className="dash-title">
        <div>
          <span className="eyebrow">Operations overview</span>
          <h1>
            {locale === "rw"
              ? "Ikigo cy’ubuyobozi"
              : locale === "fr"
                ? "Centre de contrôle"
                : "Command centre"}
          </h1>
          <p>
            {locale === "rw"
              ? "Amakuru y’abanditsi, abasomyi na sisitemu mu gihe nyacyo."
              : locale === "fr"
                ? "Signaux éditoriaux, audience et plateforme en temps réel."
                : "Live editorial, audience and platform signals."}
          </p>
        </div>
        <div className="title-actions">
          <button className="date-filter">
            <Icon name="calendar" /> Last 30 days <Icon name="chevron" />
          </button>
          <button className="btn btn-blue" onClick={onCreate}>
            <Icon name="plus" /> Create writer
          </button>
        </div>
      </div>
      <div className="health-strip">
        <div>
          <i /> All systems operational
        </div>
        <span>Last checked 2 minutes ago</span>
        <button>
          View system health <Icon name="arrow" />
        </button>
      </div>
      <div className="stats-grid admin-stats">
        {[
          ["1.28M", "Website visits", "+18.2%"],
          ["4,892", "Total articles", "+84"],
          ["18", "Pending review", "Needs attention"],
          ["42", "Active writers", "+3"],
          ["312", "Properties", "+12"],
          ["86.4K", "Subscribers", "+6.8%"],
        ].map((s, i) => (
          <div className="stat-card" key={s[1]}>
            <div className="flex-between">
              <span>{s[1]}</span>
              <Icon name={i === 3 ? "users" : i === 0 ? "eye" : "file"} />
            </div>
            <strong>{s[0]}</strong>
            <small className={i === 2 ? "warning" : ""}>{s[2]}</small>
          </div>
        ))}
      </div>
      <div className="admin-grid">
        <div className="panel traffic-panel">
          <div className="panel-title">
            <div>
              <h2>Audience overview</h2>
              <p>Unique visits across all platforms</p>
            </div>
            <div className="tabs">
              <button className="active">30 days</button>
              <button>90 days</button>
              <button>Year</button>
            </div>
          </div>
          <div className="chart-meta">
            <strong>1,284,390</strong>
            <span>+18.2% vs previous period</span>
          </div>
          <div className="chart">
            <div className="chart-labels">
              <span>60K</span>
              <span>40K</span>
              <span>20K</span>
              <span>0</span>
            </div>
            <svg viewBox="0 0 700 210" preserveAspectRatio="none">
              <defs>
                <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#1263D8" stopOpacity=".28" />
                  <stop offset="1" stopColor="#1263D8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                className="area"
                d="M0,185 C50,175 65,145 115,155 S175,120 225,130 S295,88 345,105 S410,45 470,73 S530,40 580,54 S640,20 700,34 L700,210 L0,210Z"
              />
              <path
                className="line"
                d="M0,185 C50,175 65,145 115,155 S175,120 225,130 S295,88 345,105 S410,45 470,73 S530,40 580,54 S640,20 700,34"
              />
            </svg>
            <div className="chart-days">
              <span>Jul 22</span>
              <span>Jul 29</span>
              <span>Aug 05</span>
              <span>Aug 12</span>
              <span>Aug 21</span>
            </div>
          </div>
        </div>
        <div className="panel review-panel">
          <div className="panel-title">
            <div>
              <h2>Review queue</h2>
              <p>Items awaiting action</p>
            </div>
            <button>View all</button>
          </div>
          {[
            ["News articles", "18", "6 urgent", 74],
            ["Properties", "7", "2 urgent", 46],
            ["Comments", "34", "12 flagged", 88],
            ["Advertisements", "5", "1 expiring", 35],
          ].map((x, i) => (
            <div className="queue-row" key={x[0]}>
              <span className={`queue-icon q${i}`}>
                <Icon name={i === 1 ? "home" : i === 2 ? "bell" : "file"} />
              </span>
              <div>
                <b>{x[0]}</b>
                <small>{x[2]}</small>
              </div>
              <div className="queue-bar">
                <i style={{ width: `${x[3]}%` }} />
              </div>
              <strong>{x[1]}</strong>
            </div>
          ))}
        </div>
      </div>
      <div className="panel editorial-table">
        <div className="panel-title">
          <div>
            <h2>Latest submissions</h2>
            <p>Recent work from the newsroom</p>
          </div>
          <button>Manage all news</button>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Article</th>
                <th>Writer</th>
                <th>Category</th>
                <th>Submitted</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "Kigali’s new creative district opens",
                  "Marie Uwase",
                  "Culture",
                  "12 min ago",
                  "Under review",
                ],
                [
                  "Ariel Wayz announces an intimate Kigali show",
                  "Eric Mugabo",
                  "Music",
                  "28 min ago",
                  "Urgent",
                ],
                [
                  "The designers defining Kigali street style",
                  "Alice Umutesi",
                  "Fashion",
                  "1 hr ago",
                  "Under review",
                ],
                [
                  "APR FC prepares for continental fixture",
                  "Jean Habineza",
                  "Sports",
                  "2 hrs ago",
                  "Returned",
                ],
              ].map((r) => (
                <tr key={r[0]}>
                  {r.map((v, i) => (
                    <td key={v}>
                      {i === 0 ? (
                        <b>{v}</b>
                      ) : i === 4 ? (
                        <span className={`status ${v.toLowerCase().replace(" ", "-")}`}>{v}</span>
                      ) : (
                        v
                      )}
                    </td>
                  ))}
                  <td>
                    <button>
                      <Icon name="more" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <AdminOperations />
    </>
  );
}

function AdminOperations() {
  return (
    <div className="operations-grid">
      <section className="panel category-performance">
        <div className="panel-title">
          <div>
            <h2>Entertainment category performance</h2>
            <p>Share of audience attention this month</p>
          </div>
          <button>Detailed report</button>
        </div>
        <div className="category-body">
          <div className="donut">
            <div>
              <strong>1.28M</strong>
              <span>Total views</span>
            </div>
          </div>
          <div className="category-legend">
            {[
              ["Music", "34%", "#1263d8"],
              ["Celebrity", "24%", "#ffc400"],
              ["Film & TV", "18%", "#159b65"],
              ["Culture", "14%", "#7656c5"],
              ["Lifestyle", "10%", "#d97042"],
            ].map(([name, value, color]) => (
              <div key={name}>
                <i style={{ background: color }} />
                <span>{name}</span>
                <b>{value}</b>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="panel live-operations">
        <div className="panel-title">
          <div>
            <h2>Live operations</h2>
            <p>Real-time publishing and moderation</p>
          </div>
          <span className="live-pill">
            <i /> LIVE
          </span>
        </div>
        <div className="operations-numbers">
          <div>
            <span>Active editors</span>
            <strong>12</strong>
            <small>Across 3 desks</small>
          </div>
          <div>
            <span>Stories in review</span>
            <strong>18</strong>
            <small>6 marked urgent</small>
          </div>
          <div>
            <span>Publishing today</span>
            <strong>27</strong>
            <small>8 scheduled</small>
          </div>
          <div>
            <span>Open incidents</span>
            <strong>2</strong>
            <small>Low priority</small>
          </div>
        </div>
        <div className="security-event">
          <span>
            <Icon name="check" />
          </span>
          <p>
            <b>All publishing services available</b>Last platform check completed 48 seconds ago
          </p>
        </div>
      </section>
    </div>
  );
}

function ManagementPage({
  role,
  title,
  displayTitle,
  onCreate,
}: {
  role: string;
  title: string;
  displayTitle: string;
  onCreate: () => void;
}) {
  const isEditor = title === "Write article";
  if (isEditor) return <Editor />;
  return (
    <>
      <div className="dash-title">
        <div>
          <span className="eyebrow">{role} workspace</span>
          <h1>{displayTitle}</h1>
          <p>Manage, review and monitor {title.toLowerCase()} from one place.</p>
        </div>
        <button className="btn btn-blue" onClick={onCreate}>
          <Icon name="plus" /> New item
        </button>
      </div>
      <div className="management-toolbar">
        <div className="dash-search">
          <Icon name="search" />
          <input placeholder={`Search ${title.toLowerCase()}…`} />
        </div>
        <button>
          <Icon name="calendar" /> Date
        </button>
        <button>
          Status <Icon name="chevron" />
        </button>
        <button>
          Category <Icon name="chevron" />
        </button>
      </div>
      <div className="panel empty-management">
        <div className="empty-icon">
          <Icon name={title.includes("Writer") ? "users" : "file"} size={30} />
        </div>
        <h2>{title} workspace</h2>
        <p>
          This product area is represented as a reusable management surface with search, filters,
          tables, responsive card states and creation workflows.
        </p>
        <button className="btn btn-blue" onClick={onCreate}>
          <Icon name="plus" /> Create new
        </button>
      </div>
    </>
  );
}

function Editor() {
  const [title, setTitle] = useState("");
  return (
    <>
      <div className="editor-top">
        <div>
          <span className="eyebrow">New story</span>
          <h1>Write an article</h1>
        </div>
        <div>
          <button className="btn btn-outline">Save draft</button>
          <button className="btn btn-outline">
            <Icon name="eye" /> Preview
          </button>
          <button className="btn btn-blue">Submit for review</button>
        </div>
      </div>
      <div className="editor-layout">
        <div className="panel editor-main">
          <label>
            ARTICLE TITLE
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Write a clear, compelling headline…"
            />
          </label>
          <label>
            SUBTITLE
            <textarea placeholder="Add context with a concise standfirst…" />
          </label>
          <label>
            STORY
            <div className="toolbar">
              <b>B</b>
              <i>I</i>
              <span>H1</span>
              <span>H2</span>
              <span>“</span>
              <span>↗</span>
            </div>
            <div
              className="writing-area"
              contentEditable
              suppressContentEditableWarning
              data-placeholder="Begin your story here…"
            />
          </label>
          <div className="upload-zone">
            <Icon name="plus" size={28} />
            <h3>Add images</h3>
            <p>Drag and drop or browse · Up to 50 images · 20 MB each</p>
          </div>
        </div>
        <aside className="editor-side">
          <div className="panel">
            <h3>Publishing</h3>
            <label>
              Category
              <select>
                <option>Select category</option>
                <option>Entertainment</option>
                <option>Music</option>
                <option>Artists</option>
                <option>Film & TV</option>
                <option>Culture</option>
              </select>
            </label>
            <label>
              Language
              <select>
                <option>English</option>
                <option>Kinyarwanda</option>
                <option>French</option>
              </select>
            </label>
            <label>
              Tags
              <input placeholder="Add tags…" />
            </label>
          </div>
          <div className="panel">
            <h3>Featured image</h3>
            <div className="small-upload">
              <Icon name="plus" />
              <span>Upload cover image</span>
            </div>
          </div>
          <div className="panel">
            <h3>SEO score</h3>
            <div className="seo-score">
              <strong>{title ? "72" : "—"}</strong>
              <span>{title ? "Good foundation" : "Start writing to analyse"}</span>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

function CreateModal({ role, close }: { role: string; close: () => void }) {
  return (
    <div className="modal-backdrop" onMouseDown={close}>
      <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <span className="eyebrow">{role} control</span>
            <h2>{role === "admin" ? "Create a new writer" : "Create a new item"}</h2>
          </div>
          <button className="icon-btn" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        <div className="form-grid">
          <label>
            Full name
            <input placeholder="e.g. Aline Uwase" />
          </label>
          <label>
            Username
            <input placeholder="aline.uwase" />
          </label>
          <label>
            Email address
            <input type="email" placeholder="name@kigaliloaded.rw" />
          </label>
          <label>
            Initial password
            <input type="password" placeholder="••••••••••" />
          </label>
        </div>
        <div className="permission-line">
          <div>
            <b>Can publish news</b>
            <span>Write and submit editorial stories</span>
          </div>
          <button className="switch on">
            <i />
          </button>
        </div>
        <div className="permission-line">
          <div>
            <b>Can publish real estate</b>
            <span>Create and submit property listings</span>
          </div>
          <button className="switch">
            <i />
          </button>
        </div>
        <div className="modal-actions">
          <button className="btn btn-outline" onClick={close}>
            Cancel
          </button>
          <button className="btn btn-blue" onClick={close}>
            Create account
          </button>
        </div>
      </div>
    </div>
  );
}

function ViewSwitcher({ view, setView }: { view: View; setView: (v: View) => void }) {
  return (
    <div className="view-switcher" aria-label="Prototype view switcher">
      <span>VIEW</span>
      {(["public", "writer", "admin"] as View[]).map((v) => (
        <button key={v} className={view === v ? "active" : ""} onClick={() => setView(v)}>
          {v}
        </button>
      ))}
    </div>
  );
}

export default function KigaliPlatform({ siteSettings }: { siteSettings?: SiteContactSettings }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const { locale, setLocale } = useSiteLocale();
  const { theme, setTheme } = useSiteTheme();
  return <><PublicSite theme={theme} setTheme={setTheme} setSearchOpen={setSearchOpen} setView={() => { window.location.href = "/login"; }} locale={locale} setLocale={setLocale} siteSettings={siteSettings} />{searchOpen && <SearchOverlay close={() => setSearchOpen(false)} />}</>;
}
