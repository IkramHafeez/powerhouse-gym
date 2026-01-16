"use client";

import { useState } from "react";
import Reveal from "./Reveal";

function Check({ inverted = false }: { inverted?: boolean }) {
  return (
    <span
      style={{
        display: "inline-flex",
        width: 18,
        height: 18,
        borderRadius: 6,
        alignItems: "center",
        justifyContent: "center",
        background: inverted ? "#fff" : "linear-gradient(90deg, var(--accent), #ff8357)",
        color: inverted ? "var(--accent)" : "#fff",
        fontSize: 12,
        marginTop: 2,
        flex: "0 0 auto",
      }}
    >
      ✓
    </span>
  );
}

type PlanType = {
  name: string;
  price: string;
  desc: string;
  items: string[];
  cta: string;
};

export default function Plan() {
  const plans: PlanType[] = [
    {
      name: "Starter",
      price: "Rs 2,999",
      desc: "Perfect to begin.",
      items: ["Gym Access", "Basic Plan", "1 Check-in / week"],
      cta: "Choose Starter",
    },
    {
      name: "Pro",
      price: "Rs 5,999",
      desc: "Best value for results.",
      items: [
        "Gym + Classes",
        "Nutrition Guide",
        "2 Check-ins / week",
        "Progress Tracking",
        "Trainer Support",
      ],
      cta: "Choose Pro",
    },
    {
      name: "Elite",
      price: "Rs 9,999",
      desc: "Maximum support.",
      items: [
        "Personal Training",
        "Custom Plan",
        "Weekly Tracking",
        "Body Composition Scan",
        "Priority Support",
      ],
      cta: "Choose Elite",
    },
  ];

  // ✅ Pro selected by default
  const [selectedPlan, setSelectedPlan] = useState<string>("Pro");

  return (
    <section id="plans" className="section plansSection">
      <div className="container">
        <Reveal>
          <p className="eyebrow plansPoppins">PLANS</p>
          <h2 className="h2 plansPoppins">Simple pricing. Serious progress.</h2>
          <p className="p plansPoppins">
            Pick a plan that matches your routine — upgrade anytime.
          </p>
        </Reveal>

        <div className="plansGrid">
          {plans.map((p, idx) => {
            const isSelected = selectedPlan === p.name;

            return (
              <Reveal key={p.name} delay={idx * 70}>
                <div
                  className={`card planCard lift ${isSelected ? "planSelected" : ""}`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedPlan(p.name)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedPlan(p.name);
                    }
                  }}
                >
                  {isSelected && <span className="planBadge">Selected</span>}

                  <div className="planTop">
                    {/* ✅ Centered header part */}
                    <div className="planHeader">
                      <h3 className="planName plansPoppins">{p.name}</h3>

                      <div className="planPriceRow plansPoppins">
                        <span className="planPriceNum">{p.price}</span>
                        <span className="planPer">/month</span>
                      </div>

                      <p className="planDesc plansPoppins">{p.desc}</p>
                    </div>

                    {/* ✅ Left-aligned list */}
                    <ul className="planList plansPoppins">
                      {p.items.map((it) => (
                        <li key={it}>
                          <Check inverted={isSelected} /> <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    className={`btn planCta ${isSelected ? "btnPrimary" : ""}`}
                    onClick={() => setSelectedPlan(p.name)}
                  >
                    {isSelected ? "Selected" : p.cta}
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
