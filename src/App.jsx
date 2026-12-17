import { Panorama, Workshop, Terminal } from "./Panorama";
import React, { useEffect, useState } from "react";
import {
  siGithub,
  siInstagram,
  siLinkedin,
  siTelegram,
  siX,
} from "simple-icons";

const blog = "https://blog.denv.it";
const github = "https://github.com/denysvitali";
const cv = "https://cv.denv.it";
const mathjs = "https://jwlss.pw/mathjs/";
const upstream = [
  {
    repo: "happy #135",
    title: "Use wizard for new session",
    href: "https://github.com/slopus/happy/pull/135",
  },
  {
    repo: "OpenHands #9334",
    title: "fix(runtime): use async in git clone",
    href: "https://github.com/OpenHands/OpenHands/pull/9334",
  },
  {
    repo: "openclaw #1602",
    title: "Add Build & Release Docker Image workflows",
    href: "https://github.com/openclaw/openclaw/pull/1602",
  },
  {
    repo: "go-coap #642",
    title: "fix: set UDP source address to original destination IP for Fly.io",
    href: "https://github.com/plgd-dev/go-coap/pull/642",
  },
  {
    repo: "http #1830",
    title: "fix(ok_http): trust manager init",
    href: "https://github.com/dart-lang/http/pull/1830",
  },
  {
    repo: "esp-hal #3837",
    title: "feat(esp-wifi): add Country Code",
    href: "https://github.com/esp-rs/esp-hal/pull/3837",
  },
  {
    repo: "ente #5999",
    title: "[mob] Trust the user trust store (Android)",
    href: "https://github.com/ente/ente/pull/5999",
  },
  {
    repo: "pgdog #133",
    title: "Add ARM64 build",
    href: "https://github.com/pgdogdev/pgdog/pull/133",
  },
];

const campaign =
  "i-was-likely-targeted-by-dprk-in-a-sophisticated-developer-malware-campaign";
const invitation =
  "mailto:denys@denv.it?subject=Speaking%20invitation&body=" +
  encodeURIComponent(
    "Hi Denys,\n\nEvent: \nDate: \nAudience: \nFormat and location: \nTopic: ",
  );
const research = [
  {
    name: "math.js",
    description:
      "A remote code execution flaw I discovered with @CapacitorSet.",
    href: mathjs,
  },
  {
    name: "COVID-19 certificates",
    description: "My analysis of forged COVID-19 certificates leaked online.",
    href: github + "/covid-cert-analysis",
  },
  {
    name: "UNK_DeadDrop",
    original: blog + "/posts/" + campaign + "/",
    href: "https://www.proofpoint.com/us/blog/threat-insight/dont-fear-repo-unkdeaddrop-phishing-campaign-targets-developers-steal",
  },
  {
    name: "Rental fraud",
    description:
      "I followed a fake apartment listing through to the payment request.",
    href: blog + "/posts/when-the-apartment-listing-is-too-good-to-be-true/",
  },
];

const ports = [
  {
    device: "Pixel C",
    id: "pixel",
    href: "https://github.com/pixelc-linux/documentation",
    description: "Arch Linux ARM on Google’s 2015 Android tablet.",
  },
  {
    device: "Surface Pro X",
    id: "surface",
    href: github + "/surface-pro-x-linux",
    description: "Linux kernel patches for Microsoft’s SQ2 hardware.",
  },
  {
    device: "Daylight DC-1",
    id: "daylight",
    docs: "https://github.com/denysvitali/dc-1-pmos/tree/HEAD/docs",
    href: github + "/dc-1-pmos",
    description: "Alpine Linux with Plasma Mobile on a paper-like display.",
  },
];

const profiles = [
  [siGithub, github],
  [siLinkedin, "https://www.linkedin.com/in/denysvitali"],
  [siX, "https://x.com/DenysVitali"],
  [siTelegram, "https://t.me/denvit"],
  [siInstagram, "https://instagram.com/denvit"],
];

const talks = [
  {
    title: "I’m a Happy engineer",
    date: "March 2026",
    image: "happy",
    video: "https://youtu.be/f1a_MRLibqU",
  },
  {
    title: "Building a photobooth from scratch",
    date: "April 2025",
    image: "photobooth",
    video: "https://www.youtube.com/watch?v=Sc1bdh_iiSA",
    slides: "https://photobooth.slides.denv.it/",
  },
  {
    title: "Porting Go to a new microcontroller",
    date: "December 2023",
    image: "microcontroller",
    slides:
      "https://docs.google.com/presentation/d/18jWccV-F2FguZiB5gXLkQFAhUFK_yl7FwkgtldwstxI/edit?usp=drivesdk",
  },
  {
    title: "Introduction to Go Generics",
    date: "April 2022",
    image: "generics",
    slides: "https://go-generics.slides.denv.it/",
  },
];

const cluster = "pmos-k3s-cluster";
const travel = "goodbye-travel-agents-hello-ai-agents";
const posts = [
  {
    title: "postmarketOS-powered Kubernetes cluster",
    slug: cluster,
    date: "2024-11-25",
    minutes: 19,
    image: "phones",
  },
  {
    title: "Inside a malware campaign targeting developers",
    slug: campaign,
    date: "2026-05-25",
    minutes: 16,
    image: "laptop",
  },
  {
    title: "Goodbye Travel Agents, Hello AI Agents",
    slug: travel,
    date: "2026-05-16",
    minutes: 19,
    image: "japan",
  },
];

function Missing() {
  return (
    <div className="missing">
      <img src="/images/penguin.svg" width="96" alt="" />
      <h1>404</h1>
      <p>Looks like I broke this one.</p>
      <a href="/">Back to denv.it</a>
    </div>
  );
}

export const pages = {
  "/404": { title: "Page not found · Denys Vitali", component: Missing },
  "/": { title: "Denys Vitali", component: Home },
  "/android/privacy": {
    title: "Privacy Policy · Denys Vitali",
    component: PrivacyPage,
  },
};

function ArrowUpRight() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M3 13 13 3M3 3h10v10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

export default function App({ path }) {
  const { component: Page } = pages[path];
  const [theme, setTheme] = useState(null);
  const [preference, setPreference] = useState("auto");
  const night = theme && (theme === "night" || theme === "sunset");

  useEffect(() => {
    function refresh() {
      window.updateScene();
      setTheme(document.documentElement.dataset.theme);
    }
    setPreference(document.documentElement.dataset.preference);
    refresh();
    const timer = setInterval(refresh, 60000);
    return () => clearInterval(timer);
  }, []);

  function choose(value) {
    document.documentElement.dataset.preference = value;
    window.updateScene();
    setTheme(document.documentElement.dataset.theme);
    setPreference(value);
    try {
      localStorage.setItem("theme", value);
    } catch {}
  }

  function toggle() {
    choose(night ? "day" : "night");
  }

  return (
    <div className="site">
      <header className="wrap bar">
        <a className="brand" href="/">
          <img src="/images/penguin.svg" alt="" width="36" height="36" />
          denv.it
        </a>
        <nav aria-label="Main">
          <a href={cv}>
            CV <ArrowUpRight />
          </a>
          <a href={blog}>
            Blog <ArrowUpRight />
          </a>
          <ThemeSwitch night={night} preference={preference} choose={choose} />
        </nav>
      </header>
      <main>
        {Page === Home ? (
          <Home night={night} toggle={toggle} />
        ) : (
          <article className="document wrap">
            <Page />
          </article>
        )}
      </main>
      <footer className="wrap bar">
        <span>© Denys Vitali</span>
        <nav aria-label="Footer">
          <a href="mailto:denys@denv.it">Contact</a>
          <a href={github + ".gpg"} title="Public PGP key">
            PGP
          </a>
          <a href="/android/privacy/">Privacy</a>
          <a href={blog + "/index.xml"}>
            RSS <ArrowUpRight />
          </a>
        </nav>
      </footer>
    </div>
  );
}

function ThemeSwitch({ night, preference, choose }) {
  return (
    <label id="theme" hidden={night === null} title="Choose scenery">
      <select
        aria-label="Time of day"
        value={preference}
        onChange={(e) => choose(e.target.value)}
      >
        <option value="auto">Automatic (local time)</option>
        <option value="sunrise">Sunrise</option>
        <option value="day">Day</option>
        <option value="sunset">Sunset</option>
        <option value="night">Night</option>
      </select>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {night ? (
          <path d="M11 0h2v4h-2zM20 11h4v2h-4zM0 11h4v2H0zM11 20h2v4h-2zM3 3h2v2h2v2H5V5H3zM17 17h2v2h2v2h-2v-2h-2zM17 5h2V3h2v2h-2v2h-2zM3 19h2v-2h2v2H5v2H3zM9 6h6v1h2v2h1v6h-1v2h-2v1H9v-1H7v-2H6V9h1V7h2z" />
        ) : (
          <path d="M10 2H6v2H4v2H2v4H1v6h2v3h3v2h4v1h5v-1h3v-2h2v-2h2v-4h-2v2h-6v-1h-3v-2H9V9H8V5h2zM17 2h2v3h3v2h-3v3h-2V7h-3V5h3z" />
        )}
      </svg>
    </label>
  );
}

function Harbor() {
  return (
    <svg
      className="harbor"
      aria-hidden="true"
      viewBox="0 0 1984 794"
      preserveAspectRatio="none"
    >
      <g shapeRendering="crispEdges">
        <g className="commuter">
          {[0, 25, 50].map((x) => (
            <g key={x} transform={`translate(${x} 611)`}>
              <path fill="#ede4cf" d="M0 0h22l2 3v4H0z" />
              <path fill="#234064" d="M2 1h5v3H2zm7 0h5v3H9zm7 0h5v3h-5z" />
              <path fill="#bd4840" d="M0 5h24v2H0z" />
            </g>
          ))}
        </g>
        {[0, 1].map((i) => (
          <g
            key={i}
            transform={
              i ? "translate(172 704)" : "translate(204 669) scale(.7)"
            }
          >
            <g className="sail">
              <path fill="#fff4da" d="M0 0v-21L-9 0zm2 0v-15L9 0z" />
              <path fill="#88354c" d="M-11 1h22l-4 4H-7z" />
              <path fill="#fff4da" opacity=".6" d="M-18 6h23v1h-23z" />
            </g>
          </g>
        ))}
        <path className="cursor" fill="#202840" d="M1103 529h17v6h-17z" />
      </g>
      <g fill="none" stroke="#fff8e9" strokeWidth="4">
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            className="steam"
            style={{ animationDelay: -i * 1.5 + "s" }}
            d="M853 597q-10-10 2-20t1-20"
          />
        ))}
      </g>
    </svg>
  );
}

function Landscape({ night, toggle }) {
  const [reveal, setReveal] = useState(false);

  return (
    <div className="scene" data-reveal={reveal}>
      <button
        className="explore"
        hidden={night === null}
        aria-pressed={reveal}
        onClick={() => setReveal(!reveal)}
      >
        {reveal ? "Hide labels" : "Explore the scene"}
      </button>
      <Panorama travel={blog + "/posts/" + travel + "/"}>
        <Workshop
          slides={talks.find((t) => t.image === "microcontroller").slides}
          cluster={blog + "/posts/" + cluster + "/"}
          firmware={upstream.find((pr) => pr.repo.startsWith("esp-hal")).href}
        />
        <div className="island">
          <svg
            className="distant-clouds"
            aria-hidden="true"
            viewBox="0 0 160 40"
            fill="currentColor"
          >
            <path d="M0 36h10v-3h7v-4h6v-3h10v3h5v3h10v2h9v2h13v2H0zM79 18h12v-3h8v-4h8V7h7V3h13v4h5v6h8v3h9v2h11v2H79z" />
          </svg>
          <div className="hillside">
            <a className="dish" href="#talks">
              <span>Talks</span>
            </a>
            <a className="beacon" href="#research">
              <span>Security research</span>
            </a>
            <a className="station" href={blog + "/posts/" + travel + "/"}>
              <span>AI travel planner ↗</span>
            </a>
          </div>
        </div>
        <a
          className="train"
          href={github + "/gtfs-server"}
          aria-label="GTFS server on GitHub"
        >
          <span>
            Next stop
            <br />
            <b>gtfs-server ↗</b>
          </span>
        </a>
        <Harbor />
        {ports.map(({ device, href, id, description, docs }) => (
          <React.Fragment key={id}>
            <button
              className="device"
              data-device={device}
              popoverTarget={id}
              hidden={night === null}
              aria-label={"Explore " + device}
            >
              <span>{device}</span>
            </button>
            <div
              id={id}
              popover="auto"
              role="dialog"
              aria-labelledby={id + "-heading"}
              className="port"
            >
              <button
                popoverTarget={id}
                popoverTargetAction="hide"
                aria-label="Close"
              >
                ×
              </button>
              <h2 id={id + "-heading"}>{device}</h2>
              <p>{description}</p>
              {id === "pixel" && <Terminal />}
              <a href={href}>
                {id === "pixel" ? "Project documentation" : "GitHub repository"}{" "}
                <ArrowUpRight />
              </a>
              {docs && (
                <a href={docs}>
                  Documentation <ArrowUpRight />
                </a>
              )}
            </div>
          </React.Fragment>
        ))}
        <button
          type="button"
          className="lamp"
          onClick={toggle}
          hidden={night === null}
          aria-label="Desk lamp night mode"
          aria-pressed={night}
          title={night ? "Switch to day" : "Switch to night"}
        >
          <span>{night ? "Day" : "Night"}</span>
        </button>
      </Panorama>
      <svg
        aria-hidden="true"
        className="birds"
        viewBox="0 0 84 44"
        fill="currentColor"
      >
        <path id="bird" d="M0 0h5v2h3v2h2V2h3V0h5v2h-4v2h-3v3H7V4H4V2H0z" />
        <use href="#bird" transform="translate(32 19) scale(.8)" />
        <use href="#bird" transform="translate(61 5) scale(.62)" />
      </svg>
      <span className="meteor" />
    </div>
  );
}

function Home({ night, toggle }) {
  return (
    <>
      <section className="hero" aria-labelledby="name">
        <div className="intro wrap">
          <h1 id="name">Denys Vitali</h1>
          <p>
            I <a href={github + "?tab=repositories&q=&type=source"}>build</a>{" "}
            and <a href="#research">break</a> stuff.
          </p>
          <div className="actions">
            <a className="cta" href={blog}>
              Read my blog <ArrowUpRight />
            </a>
            <nav aria-label="Social profiles">
              {profiles.map(([icon, href]) => (
                <a
                  key={href}
                  href={href}
                  aria-label={icon.title}
                  title={icon.title}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={icon.path} />
                  </svg>
                </a>
              ))}
            </nav>
          </div>
        </div>
        <Landscape night={night} toggle={toggle} />
      </section>
      <section className="posts wrap" aria-labelledby="writing">
        <div className="bar">
          <h2 id="writing">From the blog</h2>
          <a href={blog + "/posts/"}>
            All posts <ArrowUpRight />
          </a>
        </div>
        <div className="stories">
          {posts.map(({ title, slug, image, date, minutes }) => (
            <a key={slug} href={blog + "/posts/" + slug + "/"}>
              <img
                src={"/images/" + image + ".webp"}
                alt=""
                width="840"
                height="346"
              />
              <div className="meta">
                <time dateTime={date}>
                  {new Date(date).toLocaleDateString("en-US", {
                    dateStyle: "medium",
                    timeZone: "UTC",
                  })}
                </time>
                {" · "}
                {minutes} min read
              </div>
              <h3>{title}</h3>
            </a>
          ))}
        </div>
      </section>
      <section className="projects wrap" aria-labelledby="talks">
        <div className="bar">
          <h2 id="talks">Talks</h2>
          <a href={invitation}>
            Invite me to speak <ArrowUpRight />
          </a>
        </div>
        <div className="talks">
          {talks.map(({ title, date, image, video, slides }) => (
            <article key={image}>
              <a href={video || slides}>
                <img
                  src={"/images/" + image + ".webp"}
                  width="832"
                  height="465"
                  alt=""
                />
                <div className="meta">
                  {date} · {video ? "Video" : "Slides"}
                </div>
                <h3>
                  {title}&nbsp;
                  <ArrowUpRight />
                </h3>
              </a>
              {video && slides && (
                <a className="slides" href={slides}>
                  View slides <ArrowUpRight />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
      <section
        className="projects wrap"
        id="research"
        aria-labelledby="security"
      >
        <div className="bar">
          <h2 id="security">Security research</h2>
        </div>
        {research.map(({ name, href, description, original }) =>
          original ? (
            <div className="project-link" key={name}>
              <strong>{name}</strong>
              <div className="reports">
                <a href={original}>
                  My investigation <ArrowUpRight />
                </a>
                <a href={href}>
                  Proofpoint’s analysis <ArrowUpRight />
                </a>
              </div>
            </div>
          ) : (
            <ProjectLink
              key={href}
              name={name}
              href={href}
              description={description}
            />
          ),
        )}
      </section>
      <section className="projects wrap" aria-labelledby="code">
        <div className="bar">
          <h2 id="code">Linux on everything</h2>
          <a href={github}>
            GitHub <ArrowUpRight />
          </a>
        </div>
        {ports.map(({ device, href, description }) => (
          <ProjectLink
            key={href}
            name={device}
            href={href}
            description={description}
          />
        ))}
      </section>
      <section className="projects wrap" aria-labelledby="upstream">
        <div className="bar">
          <h2 id="upstream">Upstream contributions</h2>
        </div>
        <ul className="pulls">
          {upstream.map(({ repo, title, href }) => (
            <li key={href}>
              <a href={href}>
                <span>{repo}</span>
                {title}
              </a>
            </li>
          ))}
          <li>
            <a
              className="more"
              href="https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3Adenysvitali+-user%3Adenysvitali"
            >
              <span aria-hidden="true">…</span> See more merged PRs{" "}
              <ArrowUpRight />
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}

function ProjectLink({ name, href, description }) {
  return (
    <a className="project-link" href={href}>
      <strong>{name}</strong>
      <span>{description}</span>
      <ArrowUpRight />
    </a>
  );
}

function PrivacyPage() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p>
        This privacy policy applies to all apps developed by Denys Vitali and
        published on the Google Play Store.
      </p>
      <h2>Data Collection</h2>
      <p>
        My apps do not collect any personal data from users. I do not use any
        tracking technologies or analytics services to monitor user activity.
      </p>
      <h2>Permissions</h2>
      <p>
        My apps may request certain permissions to provide functionality. These
        permissions are only used for their intended purpose and are not used to
        collect any personal data.
      </p>
      <h2>Changes to This Policy</h2>
      <p>
        I may update this privacy policy from time to time. Any changes will be
        posted on this page.
      </p>
      <h2>Contact Me</h2>
      <p>
        If you have any questions or concerns about this privacy policy, please
        contact me at <a href="mailto:privacy@denv.it">privacy@denv.it</a>.
      </p>
    </>
  );
}
