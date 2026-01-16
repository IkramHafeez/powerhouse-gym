import Image from "next/image";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="home" className="hero">
      {/* Full background image */}
      <div className="heroBg" aria-hidden="true">
        <Image
          src="/hero.jpg"  // ✅ change to your real filename
          alt=""
          fill
          priority
          className="heroBgImg"
        />
        <div className="heroOverlay" />
      </div>

      <div className="container">
        <div className="heroGrid">
          <div>
            <Reveal>
              <p className="kicker">TRAIN SMARTER • GET STRONGER</p>
              <h1 className="h1">
                Transform Your Body <br />
                in <span style={{ color: "var(--accent)" }}>8 Weeks</span>
              </h1>

              <p className="p" style={{ color: "rgba(255,255,255,0.82)" }}>
                Premium coaching, structured programs, and real progress tracking — without confusion.
              </p>

              <div className="heroActions">
                <a className="btn btnPrimary" href="#plans">
                  Start Free Trial
                </a>
                <a className="btn btnGhost" href="#plans">
                  View Plans
                </a>
              </div>

              
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
