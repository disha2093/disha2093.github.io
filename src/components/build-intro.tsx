import type { CSSProperties } from "react";

const frames = [
  { name: "masthead", label: "MAPPING · NAVIGATION", color: "#702235", delay: "0s" },
  { name: "signal", label: "WRITING · DATA ANALYST", color: "#647452", delay: "0.22s" },
  { name: "headline", label: "TYPING · DATA → DIRECTION", color: "#ad7240", delay: "0.48s" },
  { name: "story", label: "WRITING · BUSINESS CONTEXT", color: "#4c6574", delay: "0.72s" },
  { name: "actions", label: "PLACING · PROJECT LINKS", color: "#8a7135", delay: "1.02s" },
  { name: "portrait", label: "BUILDING · PROFILE CARD", color: "#702235", delay: "1.3s" },
  { name: "scroll", label: "SETTING · EXPLORE PATH", color: "#647452", delay: "1.58s" },
];

const flights = [
  { x: "-5vw", y: "12vh", dx: "13vw", dy: "3vh" },
  { x: "31vw", y: "-5vh", dx: "7vw", dy: "9vh" },
  { x: "88vw", y: "9vh", dx: "-16vw", dy: "2vh" },
  { x: "14vw", y: "40vh", dx: "20vw", dy: "-12vh" },
  { x: "57vw", y: "7vh", dx: "-26vw", dy: "16vh" },
  { x: "102vw", y: "27vh", dx: "-29vw", dy: "6vh" },
  { x: "5vw", y: "76vh", dx: "17vw", dy: "-20vh" },
  { x: "76vw", y: "78vh", dx: "-15vw", dy: "-17vh" },
  { x: "-6vw", y: "51vh", dx: "18vw", dy: "-7vh" },
  { x: "44vw", y: "103vh", dx: "-6vw", dy: "-30vh" },
  { x: "99vw", y: "55vh", dx: "-28vw", dy: "-9vh" },
  { x: "25vw", y: "-7vh", dx: "13vw", dy: "17vh" },
  { x: "67vw", y: "-5vh", dx: "-5vw", dy: "20vh" },
  { x: "-7vw", y: "88vh", dx: "21vw", dy: "-29vh" },
  { x: "105vw", y: "84vh", dx: "-25vw", dy: "-24vh" },
  { x: "36vw", y: "94vh", dx: "4vw", dy: "-32vh" },
  { x: "81vw", y: "-6vh", dx: "-19vw", dy: "25vh" },
  { x: "11vw", y: "-6vh", dx: "7vw", dy: "27vh" },
  { x: "-6vw", y: "29vh", dx: "19vw", dy: "2vh" },
  { x: "105vw", y: "42vh", dx: "-25vw", dy: "-2vh" },
];

const roles = ["layout", "copy", "motion", "data", "type"];

export function BuildIntro() {
  return (
    <div aria-hidden="true" className="build-intro">
      <div className="build-frame-layer">
        {frames.map((frame) => (
          <div
            className={"build-frame build-frame-" + frame.name}
            key={frame.name}
            style={{ "--frame-color": frame.color, "--frame-delay": frame.delay } as CSSProperties}
          >
            <svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 100 100">
              <rect height="98" pathLength="1000" rx="2" width="98" x="1" y="1" />
            </svg>
            <span className="build-frame-label">{frame.label}</span>
          </div>
        ))}
      </div>

      {flights.map((flight, index) => (
        <span
          className="build-agent"
          key={index}
          style={{
            "--agent-color": frames[index % frames.length].color,
            "--agent-delay": String(index * 0.08) + "s",
            "--agent-x": flight.x,
            "--agent-y": flight.y,
            "--agent-dx": flight.dx,
            "--agent-dy": flight.dy,
          } as CSSProperties}
        >
          <svg aria-hidden="true" viewBox="0 0 20 24">
            <path d="M2 1.5 2.2 21l5.1-5.3 3.1 6.7 3-1.5-3.1-6.5 7.3-.4L2 1.5Z" />
          </svg>
          <span className="build-agent-label">{roles[index % roles.length]}-{String(index + 1).padStart(2, "0")}</span>
        </span>
      ))}

      <div className="build-status">
        <span className="build-status-kicker">LIVE PAGE BUILD</span>
        <span className="build-status-live">20 agents mapping the portfolio</span>
        <span className="build-status-ready">1 editor · all sections ready</span>
        <span className="build-progress"><span /></span>
      </div>
      <span className="build-final-cursor">
        <svg aria-hidden="true" viewBox="0 0 20 24">
          <path d="M2 1.5 2.2 21l5.1-5.3 3.1 6.7 3-1.5-3.1-6.5 7.3-.4L2 1.5Z" />
        </svg>
      </span>
    </div>
  );
}

