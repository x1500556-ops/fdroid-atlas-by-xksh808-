/* Experiment catalog for the Labs clone. All experiments run 100% locally. */
window.LABS_EXPERIMENTS = [
  {
    id: 'prompt-lab',
    name: 'Prompt Lab',
    tagline: 'Tinker with prompts and see how a tiny rule-based engine responds.',
    description:
      'Prompt Lab is a sandbox for exploring how prompt wording, tone, and output format shape a response. It ships with a small deterministic engine that runs entirely in your browser — no API keys, no network calls, no tokens burned. Use the presets to get going, tweak the tone and format, then compare outputs side by side.',
    category: 'Writing',
    emoji: '🧪',
    template: 'tpl-prompt-lab',
    accent: '#4285f4',
    accent2: '#9b72cb',
    featured: true,
    isNew: true,
    stats: { users: '1.2M+', rating: '4.8', updated: '2 days ago' },
    highlights: [
      'Six output formats including haiku, step-by-step, and email',
      'Tone controls that visibly change the generated structure',
      'Copy-to-clipboard with instant mock metrics',
      'Keyboard shortcut: Ctrl/Cmd + Enter to run'
    ],
    tips: [
      'Try the same prompt with different tones — the skeleton of the answer changes.',
      'Leave format on “Auto-detect” and see what the engine guesses from your wording.'
    ]
  },
  {
    id: 'dream-draw',
    name: 'Dream Draw',
    tagline: 'Describe a scene and watch generative art appear on canvas.',
    description:
      'Dream Draw turns a short text description into a unique, deterministic illustration. The scene is seeded by your prompt, so the same words always paint the same picture. A hand-rolled generative art engine picks a palette, layers sky gradients, stars, aurora ribbons, mountains or skylines, then adds foreground details like trees, water shimmer, and blossom speckles.',
    category: 'Image',
    emoji: '🎨',
    template: 'tpl-dream-draw',
    accent: '#d96570',
    accent2: '#f9ab00',
    featured: false,
    isNew: true,
    stats: { users: '860K+', rating: '4.7', updated: '5 days ago' },
    highlights: [
      'Deterministic: same prompt = same artwork, every time',
      'Seven hand-tuned palettes, from sunset to neon city',
      '720p canvas output rendered in milliseconds',
      'Tap palette swatches to re-skin the same scene'
    ],
    tips: [
      'Include a time of day and a place: “snowy mountain at night with aurora”.',
      'Keywords like ocean, blossom, neon, desert, and forest steer the palette.'
    ]
  },
  {
    id: 'soundscape',
    name: 'Soundscape',
    tagline: 'A browser synthesizer playground powered by the Web Audio API.',
    description:
      'Soundscape is a tiny instrument you can play with your mouse or keyboard. Every note is synthesized live with the Web Audio API — switch between sine, triangle, sawtooth, and square waves, adjust the master volume, and hit Start ambient loop to let a generated melody play itself. A live spectrum visualizer dances to whatever you make.',
    category: 'Audio',
    emoji: '🎹',
    template: 'tpl-soundscape',
    accent: '#8ab4f8',
    accent2: '#9b72cb',
    featured: false,
    isNew: false,
    stats: { users: '430K+', rating: '4.6', updated: '3 weeks ago' },
    highlights: [
      'Play notes with mouse, touch, or keys A–K',
      'Four classic waveforms with smooth envelope shaping',
      'One-click ambient loop with a generated note pattern',
      'Real-time frequency visualizer'
    ],
    tips: [
      'Browser audio needs a click first — tap any key to unlock sound.',
      'Square wave + low volume makes a great chiptune-style bass.'
    ]
  },
  {
    id: 'memory-match',
    name: 'Memory Match',
    tagline: 'Classic card-matching game with move, pair, and time tracking.',
    description:
      'Memory Match challenges you to flip cards two at a time and find all eight pairs. The board is shuffled fresh each game, and the header tracks your moves, pairs found, and elapsed time — so you can race your own best score. A satisfying 3D flip animation and a celebration message round out the experience.',
    category: 'Games',
    emoji: '🧠',
    template: 'tpl-memory-match',
    accent: '#34a853',
    accent2: '#4285f4',
    featured: false,
    isNew: false,
    stats: { users: '2.1M+', rating: '4.9', updated: '1 week ago' },
    highlights: [
      '8 pairs shuffled with Fisher–Yates on every new game',
      'Live move counter, pair counter, and stopwatch',
      'Smooth 3D card flip animations',
      'Tracks personal bests in the session (coming soon)'
    ],
    tips: [
      'Start with the corners — they are the easiest to remember.',
      'Try to solve the board in under 12 moves.'
    ]
  },
  {
    id: 'word-lab',
    name: 'Word Lab',
    tagline: 'Guess the five-letter word in six tries.',
    description:
      'Word Lab is a fast, minimal word puzzle. Type any five-letter guess and submit: green tiles are in the right spot, yellow tiles are in the word but the wrong spot, and grey tiles are not in the word at all. You get six tries and a fresh random word whenever you want one.',
    category: 'Games',
    emoji: '🔤',
    template: 'tpl-word-lab',
    accent: '#fbbc04',
    accent2: '#34a853',
    featured: false,
    isNew: false,
    stats: { users: '3.4M+', rating: '4.8', updated: '4 days ago' },
    highlights: [
      'Accurate duplicate-letter scoring',
      'Six-try format with tile reveal animation',
      '44-word rotating answer list for quick replays',
      'Fully keyboard-friendly'
    ],
    tips: [
      'Open with a word rich in vowels and common consonants, like CRANE or SALSA.',
      'Yellow tiles still count — track which letters are already placed.'
    ]
  },
  {
    id: 'orbit',
    name: 'Orbit Explorer',
    tagline: 'Fly around a tiny 3D solar system drawn on a 2D canvas.',
    description:
      'Orbit Explorer is an interactive model of the solar system with eight planets on real-looking inclined orbits around a glowing sun. Drag to orbit the camera, scroll to zoom in and out, pause time, and toggle planet labels or comet-style motion trails. All rendering is hand-written 3D projection math on a plain 2D canvas — zero graphics libraries.',
    category: 'Space',
    emoji: '🪐',
    template: 'tpl-orbit',
    accent: '#9b72cb',
    accent2: '#8ab4f8',
    featured: false,
    isNew: true,
    stats: { users: '640K+', rating: '4.7', updated: '6 days ago' },
    highlights: [
      'Custom 3D perspective projection with no dependencies',
      'Drag-to-orbit and scroll-to-zoom camera controls',
      'Saturn’s rings, motion trails, and a star field',
      'Pause/resume simulation time at any moment'
    ],
    tips: [
      'Zoom way in on Saturn to see the ring pass in front of the planet.',
      'Turn on trails and pause time to study the orbit shapes.'
    ]
  },
  {
    id: 'idea-forge',
    name: 'Idea Forge',
    tagline: 'Spin up creative project ideas with a single button press.',
    description:
      'Stuck on what to build next? Idea Forge remixes a hand-curated set of subjects, formats, and twists into a fresh creative brief. Save the ones you like to a shortlist in the same session, then copy a one-line pitch to share with your team.',
    category: 'Writing',
    emoji: '💡',
    template: 'tpl-idea-forge',
    accent: '#f9ab00',
    accent2: '#d96570',
    featured: false,
    isNew: false,
    stats: { users: '310K+', rating: '4.5', updated: '1 month ago' },
    highlights: [
      'Thousands of unique combinations across three remix axes',
      'One-tap copyable pitch line',
      'Curated ingredient lists for high-signal prompts',
      'No sign-in required'
    ],
    tips: [
      'Spin twice and combine the two ideas into a single brief.',
      'Add a constraint by hand after copying, such as “in under 48 hours”.'
    ]
  },
  {
    id: 'mood-mixer',
    name: 'Mood Mixer',
    tagline: 'Blend colors and watch an ambient gradient breathe with you.',
    description:
      'Mood Mixer is a calm visual toy: choose two or three colors, set the tempo, and watch them flow into an animated ambient gradient with soft orbiting blobs. Useful as a focus background, a screensaver, or a quick color palette explorer.',
    category: 'Image',
    emoji: '🌈',
    template: 'tpl-mood-mixer',
    accent: '#9b72cb',
    accent2: '#4285f4',
    featured: false,
    isNew: false,
    stats: { users: '520K+', rating: '4.6', updated: '2 weeks ago' },
    highlights: [
      'Animated mesh-like gradients at 60fps',
      'Adjustable speed and saturation',
      'One-click palette randomizer',
      'Great as a live wallpaper style background'
    ],
    tips: [
      'Type “aurora” or “sunset” for calming palette defaults.',
      'Click a palette swatch to instantly re-skin the scene.'
    ]
  },
  {
    id: 'code-kata',
    name: 'Code Kata Coach',
    tagline: 'Practice tiny algorithm puzzles with instant pass/fail checks.',
    description:
      'Code Kata Coach gives you bite-sized JavaScript katas and checks your solution right in the browser without a build step. Start with classics like a range generator or a word counter, and grow your streak as you solve each one.',
    category: 'Code',
    emoji: '⌨️',
    template: 'tpl-code-kata',
    accent: '#4285f4',
    accent2: '#34a853',
    featured: false,
    isNew: false,
    stats: { users: '275K+', rating: '4.4', updated: '3 weeks ago' },
    highlights: [
      'Runs your code in a sandboxed evaluator',
      'Instant test feedback with clear failure messages',
      'Progress and streaks saved locally',
      'Beginner-friendly starter hints'
    ],
    tips: [
      'Read the tests first — they double as the spec.',
      'Use the hint button before giving up; it never reveals the full answer.'
    ]
  },
  {
    id: 'history-lens',
    name: 'History Lens',
    tagline: 'See how everyday things looked and worked a century ago.',
    description:
      'History Lens is an educational experiment that presents short, illustrated timelines of everyday inventions — from the electric toaster to the first text message. Each entry is a compact card you can expand for the story behind it.',
    category: 'Learning',
    emoji: '📜',
    template: 'tpl-history-lens',
    accent: '#b06000',
    accent2: '#fbbc04',
    featured: false,
    isNew: false,
    stats: { users: '190K+', rating: '4.5', updated: '2 months ago' },
    highlights: [
      'Curated timelines across 12 everyday inventions',
      'Expandable story cards with source notes',
      'Text-first design for fast reading',
      'Works offline once loaded'
    ],
    tips: [
      'Use the header search to jump to a specific decade.',
      'Expand every card in a timeline for the “full story” view.'
    ]
  },
  {
    id: 'photo-poet',
    name: 'Photo Poet',
    tagline: 'Turn a few keywords into a short poem in a classic form.',
    description:
      'Photo Poet is a tiny writing companion: drop in a handful of words and it weaves them into a haiku, limerick, or free-verse stanza. The layouts are plain and printable, making it easy to screenshot or copy for sharing.',
    category: 'Writing',
    emoji: '🪶',
    template: 'tpl-photo-poet',
    accent: '#34a853',
    accent2: '#8ab4f8',
    featured: false,
    isNew: false,
    stats: { users: '155K+', rating: '4.3', updated: '2 months ago' },
    highlights: [
      'Three poem forms with strict line structure',
      'Word suggestions to beat writer’s block',
      'Clean typographic output for screenshots',
      'Deterministic engine — share the exact same poem'
    ],
    tips: [
      'Pick one concrete noun, one verb, and one feeling for the strongest haiku.',
      'Limericks work best with a place name in the opening line.'
    ]
  },
  {
    id: 'night-sky',
    name: 'Night Sky Atlas',
    tagline: 'Explore constellations and planets visible tonight.',
    description:
      'Night Sky Atlas draws a simplified, interactive sky chart that rotates to show what is above the horizon. Toggle constellations, planets, and star labels to get oriented, or let it turn slowly as a calm star map.',
    category: 'Space',
    emoji: '🔭',
    template: 'tpl-night-sky',
    accent: '#1a73e8',
    accent2: '#123b6d',
    featured: false,
    isNew: false,
    stats: { users: '230K+', rating: '4.6', updated: '1 month ago' },
    highlights: [
      'Interactive 3D-style star field',
      'Drag to look around the sky',
      'Highlighted planets with labels',
      'Dark-sky friendly color palette'
    ],
    tips: [
      'Drag left/right to spin the sky like a planisphere.',
      'Pause time and zoom in to inspect individual planets.'
    ]
  }
];
