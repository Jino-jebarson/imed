import { useEffect, useRef } from "react";
import "./compass.css";
import { IMED_LOGO_SRC } from "./logo";
import { initCompass } from "./initCompass";

/**
 * iMED Career Compass v8 React component.
 * Renders the exact Career Compass UI, styles, animations, and flow.
 */
export default function CareerCompass() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cleanup = initCompass(root);
    return () => {
      cleanup();
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div ref={rootRef} className="cc-root" data-part="0">
      <div className="atmo" aria-hidden="true" />
      <header className="top">
        <div className="in">
          <span className="brand">
            <img alt="iMED Academy logo" src={IMED_LOGO_SRC} />
            <span>
              <b>
                iMED<sup>™</sup>
              </b>
              <i>Academy</i>
            </span>
          </span>
          <div className="stepinfo">
            <div id="stepTxt" />
            <div className="mini" id="miniEmb" aria-hidden="true" />
          </div>
        </div>
        <div className="legs" id="legs" aria-hidden="true">
          <i>
            <b />
          </i>
          <i>
            <b />
          </i>
          <i>
            <b />
          </i>
          <i>
            <b />
          </i>
          <i>
            <b />
          </i>
          <i>
            <b />
          </i>
        </div>
      </header>
      <main id="app" />
      <canvas id="confetti" aria-hidden="true" />
      <div id="overlay" />
      <footer>
        <div className="in">
          iMED Academy™ · NSDC-Approved Training Partner · Kaloor, Kochi ·{" "}
          <span id="footmail" />
          <br />
          Career Compass gives career guidance only. It is not a psychological or
          medical assessment.
        </div>
      </footer>
    </div>
  );
}
