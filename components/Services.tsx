"use client";

import React from "react";
import Reveal from "./Reveal";

type IconType = "bolt" | "fire" | "heart" | "stretch" | "user" | "leaf";

function Icon({ type, size = 38 }: { type: IconType; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none" as const };
  const stroke = {
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (type === "bolt")
    return (
      <svg {...common}>
        <path {...stroke} d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z" />
      </svg>
    );

  if (type === "fire")
    return (
      <svg {...common}>
        <path
          {...stroke}
          d="M12 22s7-4 7-11c0-3-1-5-3-7 0 3-2 5-4 6-2-2-2-5-2-8-4 3-6 7-6 11 0 7 8 9 8 9Z"
        />
      </svg>
    );

  if (type === "heart")
    return (
      <svg {...common}>
        <path
          {...stroke}
          d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"
        />
      </svg>
    );

  if (type === "stretch")
    return (
      <svg {...common}>
        <path {...stroke} d="M6 18c2-3 6-6 12-8" />
        <path {...stroke} d="M8 8l3 3" />
        <path {...stroke} d="M6 6h4" />
        <path {...stroke} d="M16 10l2-2" />
      </svg>
    );

  if (type === "user")
    return (
      <svg {...common}>
        <path {...stroke} d="M20 21a8 8 0 1 0-16 0" />
        <path {...stroke} d="M12 13a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z" />
      </svg>
    );

  // leaf
  return (
    <svg {...common}>
      <path {...stroke} d="M20 4s-6 0-10 4-4 10-4 10 6 0 10-4 4-10 4-10Z" />
      <path {...stroke} d="M10 14c2-2 6-4 10-4" />
    </svg>
  );
}

export default function Services() {
  const items: { title: string; text: string; icon: IconType }[] = [
    {
      title: "Strength Training",
      text: "Build muscle safely with progressive overload and proper form guidance for steady gains.",
      icon: "bolt",
    },
    {
      title: "Fat Loss",
      text: "Smart cardio + strength training with tracking to burn fat while keeping lean muscle.",
      icon: "fire",
    },
    {
      title: "HIIT / Conditioning",
      text: "Fast interval sessions that boost endurance and improve performance without long workouts.",
      icon: "heart",
    },
    {
      title: "Mobility",
      text: "Improve flexibility and joint health to move better, recover faster, and train pain-free with benifits.",
      icon: "stretch",
    },
    {
      title: "Personal Training",
      text: "1-on-1 coaching with customized programs and weekly check-ins to stay on track to become healthy.",
      icon: "user",
    },
    {
      title: "Nutrition",
      text: "Simple nutrition habits that fit your routine for energy, recovery, and better results with our team.",
      icon: "leaf",
    },
  ];

  return (
    <section id="classes" className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">CLASSES</p>
          <h2 className="h2 classesTitle">Programs that actually work.</h2>
          <p className="p">Pick a program, stay consistent, and let results speak.</p>
        </Reveal>

        <div className="sp20" />

        <div className="grid3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 80}>
              <div className="card featureCard lift">
                <div className="featureIcon">
                  <Icon type={it.icon} size={38} />
                </div>
                <h3 className="featureTitle">{it.title}</h3>
                <p className="featureText">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
