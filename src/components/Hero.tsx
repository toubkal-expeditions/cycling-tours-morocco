"use client";
import {responsive} from "@/data/photos";
import { useState } from "react";
import { photo } from "@/data/photos";
const slides = [
  [photo("/", "atlas.webp"), "High Atlas Mountains"],
  [photo("/destinations/agafay/", "ride1.webp"), "Agafay Desert"],
  [photo("/destinations/atlantic-coast/", "ride2.webp"), "Atlantic Coast"],
  [photo("/destinations/imlil/", "ride3.webp"), "Imlil Valley"],
  [photo("/destinations/toubkal/", "ride0.webp"), "Toubkal Foothills"],
];
export default function Hero() {
  const [index, set] = useState(0);
  function slide(n: number) {
    set((i) => (i + n + slides.length) % slides.length);
  }
  return (
    <>
      <div className="hero">
        <img id="photo" fetchPriority="high" {...responsive(slides[index][0],"100vw")} alt={slides[index][1]} />
        <div>
          <div className="tag">Guided cycling tours in Morocco</div>
          <h1>
            Ride Morocco.
            <br />
            Beyond the road.
          </h1>
          <p>
            Explore the Atlas Mountains, desert tracks and Atlantic coast on
            guided cycling adventures with local riders.
          </p>
          <a href="/cycling-trips/" className="btn">
            Explore tours <b>→</b>
          </a>
          <a className="btn outline" href="/tailor-made/">
            Plan a private trip
          </a>
        </div>
        <div className="row bottom">
          <div className="controls">
            <button
              className="circle"
              aria-label="Previous photo"
              onClick={() => slide(-1)}
            >
              ←
            </button>
            <span id="number">0{index + 1} / 05</span>
            <button
              className="circle"
              aria-label="Next photo"
              onClick={() => slide(1)}
            >
              →
            </button>
          </div>
          <div className="location">
            <svg
              width="19"
              height="22"
              viewBox="0 0 24 24"
              stroke="currentColor"
              fill="none"
              strokeWidth="1.8"
            >
              <path d="M12 22S4 14 4 9a8 8 0 1 1 16 0q0 5-8 13Z" />
              <circle cx="12" cy="9" r="3" />
            </svg>
            <span id="place" aria-live="polite">
              {slides[index][1]}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
