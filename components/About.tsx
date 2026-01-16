"use client";

import React from "react";
import Reveal from "./Reveal";

export default function About() {
  const items = [
    {
      title: "Beginner Friendly",
      text: "Clear guidance so you never feel lost.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M20 21a8 8 0 0 0-16 0"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M12 13a5 5 0 1 0-5-5 5 5 0 0 0 5 5Z"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      ),
    },
    {
      title: "Progress Tracking",
      text: "Weekly check-ins and measurable improvements.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M4 19V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M20 19H4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M7 14l3-3 3 2 4-5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      title: "Clean Environment",
      text: "Modern equipment and supportive vibe.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2l1.8 5.5H19l-4.3 3.2L16.5 16 12 12.8 7.5 16l1.8-5.3L5 7.5h5.2L12 2Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  return (
    <section id="about" className="section about">
      <div className="aboutBg" aria-hidden="true" />
      <div className="container aboutInner">
        <Reveal>
          <p className="kicker">ABOUT</p>
          <h2 className="h2 aboutTitle">A gym built for real progress.</h2>
          <p className="p aboutText">
            Simple system: plan → coach → progress. No confusion — just results.
          </p>
        </Reveal>

        <div className="aboutCards">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 90}>
              <div className="aboutCard">
                <div className="aboutIcon">{it.icon}</div>
                <h3 className="aboutCardTitle">{it.title}</h3>
                <p className="aboutCardText">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
