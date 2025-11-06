'use client';

import { useEffect, useState } from 'react';

const riders = [
  {
    name: 'Arjun',
    company: 'BlinkCart',
    quote: 'Yaar, poora hafta nikal gaya…',
    mood: 'Fatigue builds across his face, helmet dangling from one hand.'
  },
  {
    name: 'Imran',
    company: 'FlashEats',
    quote: 'Kuch kamaai hi nahi…',
    mood: 'He scrolls endlessly through payout stats glowing on his phone.'
  },
  {
    name: 'Dev',
    company: 'DashDrop',
    quote: 'Sab commission mein chala jaata hai.',
    mood: 'Hands wrapped around a steaming kullad, warming tired fingers.'
  },
  {
    name: 'Sameer',
    company: 'QuickGo',
    quote: '…',
    mood: 'Stares into traffic, leaning on a fading red scooter.'
  }
];

const dialogue = [
  {
    speaker: 'Rider 1',
    line: 'Yaar, poora hafta nikal gaya…'
  },
  {
    speaker: 'Rider 1',
    line: 'Kuch kamaai hi nahi…'
  },
  {
    speaker: 'Rider 2',
    line: 'Sab commission mein chala jaata hai.'
  }
];

const timelineStages = [
  {
    title: 'The Stall',
    description:
      'Muted hustle, chai steam, and the sting of earnings lost to commissions. Four riders sharing one exhaustion.',
    bullets: [
      'Camera drifts through worn-out bikes, cracked helmets, and delivery bags with peeling logos.',
      'Phone screen glow lights Arjun’s face as he rubs his temples.',
      'Clinking glasses, one scooter idling in the background, conversations overlapping in murmurs.'
    ],
    visual: {
      tag: 'Mood Board',
      highlight: 'Dusk over chai stall',
      subtext: 'Dusty gold light, chai steam curling upward, neon sign flicker.'
    }
  },
  {
    title: 'ROVE Emerges',
    description:
      'A subtle shift. Purple hue slips into frame as the ROVE rider steps out, shoulders relaxed, parcel tucked neatly beneath his arm.',
    bullets: [
      'Sun beam catches the stitched ROVE logo, revealing clean contrast against the chaos.',
      'Hopeful pad melds with ambient beat, sound dips as heads turn.',
      'Camera glides, following the confident stride toward a polished bike.'
    ],
    visual: {
      tag: 'Hero Moment',
      highlight: 'ROVE steps forward',
      subtext: 'Lens flare brushes the parcel; whispers ripple through the crew.'
    }
  },
  {
    title: 'Turning Point',
    description:
      'Curiosity swells; two riders edge closer, voices now hushed with respect rather than complaint.',
    bullets: [
      'Close-up reveals textured brown parcel with crisp ROVE emblem embossed in copper ink.',
      'Rider 1 breaks the silence: “Bhai… yeh kya hai?”',
      'Ignition kicks softly, hopeful beat rising—a promise of a different hustle.'
    ],
    visual: {
      tag: 'Resolution',
      highlight: 'Curiosity ignites',
      subtext: 'Purple washes over the frame, chai steam now backlit with optimism.'
    }
  }
];

const audioTracks = [
  {
    title: 'Street Atmosphere — Ahmedabad Market',
    description: 'Base ambience, subtle crowd murmur, distant honks, occasional cycle bell.',
    source: 'FreeSound • "Ahmedabad Market" by Fesliyan Studios (CC0)',
    url: 'https://freesound.org/data/previews/459/459779_8386273-lq.mp3'
  },
  {
    title: 'Teacups & Stall Details',
    description: 'Soft ceramic clinks, kettle hiss, liquid pour to accent chai stall intimacy.',
    source: 'Pixabay • "Tea Cups" by Lesfm',
    url: 'https://cdn.pixabay.com/download/audio/2021/08/08/audio_3b2b9c5f5d.mp3?filename=tea-cups-6101.mp3'
  },
  {
    title: 'Low Emotional Pad',
    description: 'Moody underscore to carry the gravity of burn-out before hope arrives.',
    source: 'Pixabay • "Ambient Cinematic" by Lite Saturation',
    url: 'https://cdn.pixabay.com/download/audio/2022/03/14/audio_90f19fec9b.mp3?filename=ambient-cinematic-ambient-112199.mp3'
  },
  {
    title: 'Hopeful Rise — ROVE Entry',
    description: 'Subtle uplift that cues in as the ROVE rider steps forward, signaling change.',
    source: 'Pixabay • "Uplifting Logo" by AlexiAction',
    url: 'https://cdn.pixabay.com/download/audio/2022/11/24/audio_26eb541f1d.mp3?filename=uplifting-logo-124618.mp3'
  },
  {
    title: 'Inspiring Reveal',
    description: 'Short motivational flare to punctuate the parcel close-up and bike ignition.',
    source: 'Pixabay • "Inspiring Logo Reveal" by SoulProdMusic',
    url: 'https://cdn.pixabay.com/download/audio/2021/08/09/audio_041902d4b7.mp3?filename=inspiring-logo-reveal-6102.mp3'
  },
  {
    title: 'Bike Ignition Accent',
    description: 'Clean single ignition sample to button the scene and propel energy forward.',
    source: 'Pixabay • "Motorcycle Start" by Pixabay',
    url: 'https://cdn.pixabay.com/download/audio/2022/03/16/audio_45ddc6442b.mp3?filename=motorcycle-start-112275.mp3'
  }
];

export default function Home() {
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    const handles = timelineStages.map((_, index) =>
      setTimeout(() => {
        setVisibleCount((prev) => Math.max(prev, index + 1));
      }, 900 * index)
    );

    return () => handles.forEach(clearTimeout);
  }, []);

  return (
    <main>
      <section className="hero">
        <div className="scene-card reveal is-visible">
          <header>
            <h2>Overheard At The Chai Stall</h2>
            <span className="badge">Evening Shift</span>
          </header>
          <div className="dialogue">
            {dialogue.map(({ speaker, line }) => (
              <div key={speaker + line} className="dialogue-line">
                <strong>{speaker}</strong>
                {line}
              </div>
            ))}
          </div>
        </div>
        <div className="scene-card reveal is-visible">
          <header>
            <h2>Tired Company Jerseys</h2>
            <span className="badge">Close-Up Cues</span>
          </header>
          <div className="rider-group">
            {riders.map((rider) => (
              <div key={rider.name} className="rider">
                <h3>{rider.name}</h3>
                <p>{rider.company}</p>
                <p>{rider.mood}</p>
                <p>
                  <em>{rider.quote}</em>
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="scene-card reveal is-visible">
          <header>
            <h2>Sound Bed — Opening</h2>
            <span className="badge">Audio Layering</span>
          </header>
          <ul>
            <li>City street ambience recorded on-location in Ahmedabad.</li>
            <li>Chai stall textures: ceramic taps, kettle hiss, gentle stir.</li>
            <li>Low emotional pad to underscore the crew’s frustration.</li>
          </ul>
        </div>
      </section>

      <section className="timeline">
        {timelineStages.map((stage, index) => {
          const isVisible = index < visibleCount;
          return (
            <article
              key={stage.title}
              className={`timeline-stage reveal${isVisible ? ' is-visible' : ''}`}
            >
              <div>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
                <ul>
                  {stage.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
              <div className="visual">
                <div className="light" />
                <span className="tag">{stage.visual.tag}</span>
                <span className="highlight">{stage.visual.highlight}</span>
                <span className="subtext">{stage.visual.subtext}</span>
              </div>
            </article>
          );
        })}
      </section>

      <section className="rove-callout reveal is-visible">
        <h2>ROVE Feels Different</h2>
        <p>
          Dark purple confidence, a crisp parcel pressed to his side, calm smile framed by golden
          sunlight. The moment he steps into view, the mood pivots from grind to possibility.
        </p>
      </section>

      <section className="audio-grid">
        {audioTracks.map((track) => (
          <div key={track.title} className="audio-card reveal is-visible">
            <h4>{track.title}</h4>
            <p>{track.description}</p>
            <small>{track.source}</small>
            <audio controls preload="none">
              <source src={track.url} type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>
          </div>
        ))}
      </section>
    </main>
  );
}
