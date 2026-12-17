import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

const commands = {
  whoami: "Denys Vitali · developer & security researcher",
  "ls projects": "pixel-c/  surface-pro-x/  daylight-dc-1/  gtfs-server/",
  "cat contact": "denys@denv.it",
  neofetch:
    "   (o_o)   Arch Linux ARM\n  /(   )\\  Google Pixel C\n   ^^ ^^   aarch64",
};

export function Terminal() {
  const [lines, setLines] = useState([]);
  const output = useRef();
  function run(command) {
    const key = command.trim();
    const result = Object.hasOwn(commands, key)
      ? commands[key]
      : "Try one of the commands below.";
    setLines((old) =>
      key === "clear" ? [] : [...old.slice(-8), "$ " + key + "\n" + result],
    );
  }
  useLayoutEffect(() => {
    output.current.scrollTop = output.current.scrollHeight;
  }, [lines]);
  return (
    <div className="shell">
      <pre ref={output} role="log">
        {lines.join("\n")}
      </pre>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(e.target.command.value);
          e.target.reset();
        }}
      >
        ${" "}
        <input
          name="command"
          placeholder="Enter command"
          autoComplete="off"
          autoCapitalize="off"
          aria-label="Terminal command"
        />
        <button aria-label="Run command">↵</button>
      </form>
      {[...Object.keys(commands), "clear"].map((key) => (
        <button key={key} onClick={() => run(key)}>
          {key}
        </button>
      ))}
    </div>
  );
}

export function Workshop({ slides, cluster, firmware }) {
  return (
    <div className="lab">
      <a className="scope" href={slides}>
        <svg viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">
          <path
            stroke="#60ffd2"
            strokeWidth="2"
            fill="none"
            d="M0 25q12.5-40 25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0"
          />
        </svg>
        <span>Go on microcontrollers</span>
      </a>
      <a className="iron" href={firmware}>
        <span>ESP firmware</span>
      </a>
      <a className="phones" href={cluster}>
        <span>postmarketOS</span>
      </a>
      <a className="rack" href="#upstream">
        <span>Upstream PRs</span>
      </a>
    </div>
  );
}

const clamp = (n, max) => Math.min(max, Math.max(0, n));

export function Panorama({ children, travel }) {
  const viewport = useRef();
  const world = useRef();
  const rail = useRef();
  const [spot, setSpot] = useState(null);
  const [found, setFound] = useState(false);
  const [following, follow] = useState(false);
  const [season, setSeason] = useState("");
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    let last = -1;
    try {
      last = Number(sessionStorage.getItem("penguin") ?? -1);
    } catch {}
    const next = (last + 1 + Math.floor(Math.random() * 3)) % 4;
    try {
      sessionStorage.setItem("penguin", next);
    } catch {}
    setSpot(next);
    setSeason(
      ["snow", "blossom", "summer", "leaves"][
        Math.floor(((new Date().getMonth() + 1) % 12) / 3)
      ],
    );
  }, []);

  function home() {
    const el = viewport.current;
    const w = world.current;
    el.parentElement.dataset.away = "false";
    w.style.removeProperty("width");
    w.style.removeProperty("height");
    el.scrollLeft = w.offsetWidth * 1.6 - el.clientWidth;
    el.scrollTop = 0;
    follow(false);
    update();
  }

  function update() {
    const el = viewport.current;
    const w = world.current.offsetWidth;
    const offset = el.scrollLeft + el.clientWidth - 1.6 * w;
    const scene = el.parentElement;
    scene.style.setProperty("--shift", offset + "px");
    scene.style.setProperty(
      "--progress",
      el.scrollLeft / (el.scrollWidth - el.clientWidth),
    );
    scene.dataset.away =
      Math.abs(offset) > 6 || world.current.offsetHeight > el.clientHeight;
    if (scene.dataset.away === "true") setMoved(true);
  }

  useLayoutEffect(() => {
    const el = viewport.current;
    const observer = new ResizeObserver(home);
    observer.observe(el);
    home();
    let drag, suppressClick, pinch;
    function down(e) {
      suppressClick = false;
      follow(false);
      if (
        e.pointerType === "mouse" &&
        e.button === 0 &&
        !e.target.closest(".port")
      )
        drag = { x: e.clientX, start: el.scrollLeft };
    }
    function move(e) {
      if (!drag || !e.buttons) return;
      const delta = drag.x - e.clientX;
      if (!suppressClick && Math.abs(delta) < 5) return;
      suppressClick = true;
      el.setPointerCapture(e.pointerId);
      el.scrollLeft = drag.start + delta;
    }
    function up() {
      drag = null;
    }
    function click(e) {
      if (suppressClick && e.detail) {
        e.preventDefault();
        e.stopPropagation();
      }
    }
    function zoom(e) {
      if (e.touches.length !== 2 || e.target.closest(".port")) {
        pinch = null;
        return;
      }
      e.preventDefault();
      const [a, b] = e.touches;
      const rect = el.getBoundingClientRect();
      const x = (a.clientX + b.clientX) / 2 - rect.left;
      const y = (a.clientY + b.clientY) / 2 - rect.top;
      const distance = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      const w = world.current;
      if (!pinch)
        pinch = {
          distance,
          width: w.offsetWidth,
          height: w.offsetHeight,
          x: x + el.scrollLeft,
          y: y + el.scrollTop,
        };
      const scale =
        ((1 +
          clamp(
            ((distance / pinch.distance) * pinch.height) / el.clientHeight - 1,
            1.5,
          )) *
          el.clientHeight) /
        pinch.height;
      w.style.width = pinch.width * scale + "px";
      w.style.height = pinch.height * scale + "px";
      el.scrollLeft = pinch.x * scale - x;
      el.scrollTop = pinch.y * scale - y;
      update();
    }
    const events = {
      pointerdown: down,
      pointermove: move,
      pointerup: up,
      pointercancel: up,
      click,
      touchstart: zoom,
      touchmove: zoom,
      touchend: zoom,
    };
    for (const [name, fn] of Object.entries(events))
      el.addEventListener(name, fn, { capture: true, passive: false });
    return () => {
      observer.disconnect();
      for (const [name, fn] of Object.entries(events))
        el.removeEventListener(name, fn, true);
    };
  }, []);

  useEffect(() => {
    if (!following) return;
    const el = viewport.current;
    el.scrollTop = el.scrollHeight;
    const train = rail.current;
    const animation = train.getAnimations()[0];
    if (!animation) return;
    const start = el.scrollLeft;
    animation.currentTime = 0;
    let frame;
    function ride() {
      const target =
        el.scrollLeft +
        train.getBoundingClientRect().left +
        train.offsetWidth / 2 -
        el.clientWidth / 2;
      const t = clamp(animation.currentTime / 1500, 1);
      el.scrollLeft = start + (target - start) * t * t * (3 - 2 * t);
      if (animation.currentTime >= 18500) follow(false);
      else frame = requestAnimationFrame(ride);
    }
    ride();
    return () => cancelAnimationFrame(frame);
  }, [following]);

  return (
    <>
      <div
        className="panorama"
        role="group"
        aria-label="Harbor and desk panorama"
        ref={viewport}
        onDragStart={(e) => e.preventDefault()}
        onScroll={update}
        onWheel={() => follow(false)}
      >
        <div ref={world} className="world" data-season={season}>
          <div className="workbench">
            {children}
            <div className="route">
              <div className="railcar" ref={rail} />
              <a
                className="flight"
                href={travel}
                aria-label="Read about AI travel planning"
              >
                ✈︎
              </a>
              {spot !== null && (
                <button
                  className="stowaway"
                  style={{ left: ["9%", "43%", "71%", "92%"][spot] }}
                  aria-label="Hidden penguin"
                  onClick={() => setFound(!found)}
                >
                  <img src="/images/penguin.svg" alt="" />
                  {found && <span>🐧 You found me!</span>}
                </button>
              )}
              <div className="weather" aria-hidden="true">
                {Array.from({ length: 32 }, (_, i) => (
                  <i
                    key={i}
                    style={{
                      left: i * 3.1 + "%",
                      animationDelay: -i * 1.71 + "s",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="navigator">
        <button onClick={home} aria-label="Return to desk">
          ⌂
        </button>
        <button className="ride" onClick={() => follow(!following)}>
          {following ? "Stop" : "Follow train"}
        </button>
        {!moved && <span>↔ Pan</span>}
        <i />
      </div>
    </>
  );
}
