'use client';

import React, { useEffect, useRef } from 'react';

interface StoryStepData {
  eyebrow: string;
  titlePrefix: string;
  titleItalic: string;
  points: string[];
}

const STORY_STEPS: StoryStepData[] = [
  {
    eyebrow: 'Why us',
    titlePrefix: 'Not a conventional ',
    titleItalic: 'school.',
    points: ['Live Lectures Only', 'Live Webinars & Offline Events', 'Learn from Industry Leaders'],
  },
  {
    eyebrow: 'What is Lenienttree',
    titlePrefix: 'Three programs, ',
    titleItalic: 'one roof.',
    points: ['Live Upskilling & Certifications', 'Industry Internships', 'Career & Founder Development'],
  },
  {
    eyebrow: 'What is Lenienttree',
    titlePrefix: 'Quality over ',
    titleItalic: 'quantity.',
    points: ['Personalized Learning Paths', 'Skills Over Labels', 'Quality Over Quantity'],
  },
  {
    eyebrow: 'What is Lenienttree',
    titlePrefix: 'A pathway, not ',
    titleItalic: 'a course.',
    points: ['Learn & Gain Exposure', 'Develop Your Potential', 'Prototype & Build'],
  },
];

const PLANT_STAGES = [
  { at: 0.22, label: 'Live', side: 1 },
  { at: 0.5, label: 'Three programs', side: -1 },
  { at: 0.76, label: 'Quality', side: 1 },
  { at: 0.97, label: 'Pathway', side: -1 },
];

export function StorySproutSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const stemRef = useRef<SVGPathElement>(null);
  const nodesRef = useRef<SVGGElement>(null);
  const crownRef = useRef<SVGGElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tickRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const stem = stemRef.current;
    const nodesG = nodesRef.current;
    const crown = crownRef.current;

    if (!track || !stage || !stem || !nodesG || !crown) return;

    const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const SVGNS = 'http://www.w3.org/2000/svg';

    // Clear previous dynamic SVG nodes on hot reload
    nodesG.innerHTML = '';

    const total = stem.getTotalLength();
    const plantParts = PLANT_STAGES.map((st) => {
      const pt = stem.getPointAtLength(total * st.at);
      const ang = st.side > 0 ? -24 : 24;

      // Create leaf group
      const leafG = document.createElementNS(SVGNS, 'g');
      leafG.setAttribute('class', 'leaf');
      leafG.setAttribute(
        'transform',
        `translate(${pt.x} ${pt.y}) scale(${st.side} 1) rotate(${ang})`
      );
      leafG.innerHTML =
        '<path class="blade" d="M0 0C22 -38 66 -50 104 -40C94 -4 52 24 0 0Z"/>' +
        '<path class="vein" d="M6 -2C34 -16 66 -26 92 -34"/>';

      // Create milestone dot + label group
      const nodeG = document.createElementNS(SVGNS, 'g');
      nodeG.setAttribute('class', 'node');
      nodeG.innerHTML =
        `<circle cx="${pt.x}" cy="${pt.y}" r="8"/>` +
        `<text x="${pt.x + (st.side > 0 ? -20 : 20)}" y="${pt.y + 4}" text-anchor="${
          st.side > 0 ? 'end' : 'start'
        }">${st.label}</text>`;

      nodesG.appendChild(leafG);
      nodesG.appendChild(nodeG);

      return { at: st.at, node: nodeG, leaf: leafG };
    });

    let ticking = false;

    const updateStory = () => {
      const isSticky = getComputedStyle(stage).position === 'sticky';
      let p = 1;

      if (!RM && track.offsetHeight > 0 && isSticky) {
        const rect = track.getBoundingClientRect();
        const span = rect.height - window.innerHeight;
        p = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 1;
      }

      const idx = Math.min(3, Math.floor(p * 4));

      if (!RM && isSticky) {
        stepRefs.current.forEach((el, i) => {
          if (el) el.classList.toggle('on', i === idx);
        });
        tickRefs.current.forEach((el, i) => {
          if (el) el.classList.toggle('on', i === idx);
        });
      }

      const f = Math.min(1, 0.1 + 0.9 * p);
      stem.style.strokeDashoffset = String(1 - f);

      plantParts.forEach((pp) => {
        const on = f >= pp.at;
        pp.node.classList.toggle('on', on);
        pp.leaf.classList.toggle('on', on);
      });

      crown.classList.toggle('on', f >= 0.985);
      ticking = false;
    };

    const onScrollOrResize = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateStory);
      }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    updateStory();

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  return (
    <section className="ink" id="story" aria-label="What is Lenienttree">
      <div className="story-track" ref={trackRef}>
        <div className="stage wrap" ref={stageRef}>
          {/* Left / Top Column: Stepped Copy & Progress Ticks */}
          <div>
            <div className="steps">
              {STORY_STEPS.map((step, i) => (
                <div
                  key={i}
                  ref={(el) => {
                    stepRefs.current[i] = el;
                  }}
                  className={`story-step ${i === 0 ? 'on' : ''}`}
                >
                  <p className="eyebrow">{step.eyebrow}</p>
                  <h2>
                    {step.titlePrefix}
                    <em>{step.titleItalic}</em>
                  </h2>
                  <ol className="pts">
                    {step.points.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>

            <div className="ticks" aria-hidden="true">
              {STORY_STEPS.map((_, i) => (
                <i
                  key={i}
                  ref={(el) => {
                    tickRefs.current[i] = el;
                  }}
                  className={i === 0 ? 'on' : ''}
                />
              ))}
            </div>
          </div>

          {/* Right / Bottom Column: Growing SVG Sprout */}
          <div className="plant" aria-hidden="true">
            <svg viewBox="0 0 400 600" id="plant" preserveAspectRatio="xMidYMax meet">
              <rect x="40" y="566" width="320" height="2" fill="#F5EFE3" opacity=".3" />
              <path
                ref={stemRef}
                id="stem"
                pathLength={1}
                d="M200 566 C200 478 150 436 178 346 C206 256 160 206 196 124"
              />
              <g ref={nodesRef} id="nodes" />
              <g ref={crownRef} id="crown">
                <rect x="164" y="56" width="64" height="64" />
                <use href="#L" x="184" y="64" width="24" height="48" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
