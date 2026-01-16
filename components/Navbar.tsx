"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  // { id: "classes", label: "Classes" },
  { id: "plans", label: "Plans" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  const lastY = useRef(0);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    lastY.current = window.scrollY;

    const update = () => {
      const y = window.scrollY;
      const diff = y - lastY.current;

      // ✅ always show near top
      if (y < 60) {
        setHidden(false);
      } else {
        // ✅ hide when scrolling down, show when scrolling up (faster)
        if (diff > 6) setHidden(true);
        if (diff < -6) setHidden(false);
      }

      lastY.current = y;
      raf.current = null;
    };

    const onScroll = () => {
      if (raf.current != null) return;
      raf.current = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf.current != null) cancelAnimationFrame(raf.current);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className={`nav ${hidden ? "navHidden" : ""}`}>
        {/* ✅ remove .container to avoid center issues */}
        <div className="navInner">
          <a className="brand" href="#home" onClick={(e) => (e.preventDefault(), go("home"))}>
  <span className="brandLogo">
  <img src="/logo.svg" alt="PowerHouse Gym" />
</span>


 
</a>


          <nav className="navLinks">
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={(e) => (e.preventDefault(), go(l.id))}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="navRight">
            <a className="btn btnPrimary" href="#contact" onClick={(e) => (e.preventDefault(), go("contact"))}>
              Join Now
            </a>

            <button className="burger" onClick={() => setOpen(true)} aria-label="Open menu">
              ☰
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="drawerOverlay" onClick={() => setOpen(false)}>
          <div className="drawer" onClick={(e) => e.stopPropagation()}>
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={(e) => (e.preventDefault(), go(l.id))}>
                {l.label}
              </a>
            ))}
            <div style={{ marginTop: 12 }}>
              <button className="btn btnPrimary" style={{ width: "100%" }} onClick={() => go("contact")}>
                Join Now
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
