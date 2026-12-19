/*
  ============================================================
  SOWN INTERACTIVE: PROJECT CONTENT
  Edit this file to change everything in the Work section.
  Save it, refresh the page, done. No other file needs touching.

  TO ADD A PROJECT: copy one project block ({ ... }) inside the
  right group, paste it after a comma, and change the text.

  TO ADD PHOTOS:
    1. Put the image file in the  images/projects/  folder.
    2. Set  "image"  to its path, e.g.  "images/projects/root-and-branch-cover.jpg"
       (card picture; use landscape 16:10, about 1600 x 1000 px).
       Also set  "imageAlt"  to a short description of what the picture shows.
    3. Add screenshots to the list, e.g.
       "screenshots": ["images/projects/rb-1.jpg", "images/projects/rb-2.jpg"]
    4. Optional:  "video": "YOUTUBE_VIDEO_ID"  shows a trailer in the detail window.
    5. Leave "image" as "" to show the plant placeholder instead.

  Links use the live addresses below. Source links follow
  https://github.com/sowninteractive/<id>.
  Keep the commas and quotes exactly as they are. If something
  breaks, a missing comma or quote is almost always the cause.
  Tip: JPG or WebP photos under 300 KB each keep the site fast.
  ============================================================
*/
window.PROJECTS = {
  "groups": [
    {
      "id": "games",
      "title": "Games",
      "projects": [
        {
          "id": "surfboardcat",
          "title": "Surfboard Cat",
          "status": "Released",
          "meta": "HTML5 · Godot 4.7",
          "summary": "A cozy, feel-good endless runner: hop urchins, smash jellyfish, dodge gulls, and collect starfish across a shifting pastel sea.",
          "description": [
            "A cozy, feel-good endless runner. Hop over urchins, smash through jellyfish, dodge gulls, and collect starfish across a shifting pastel sea.",
            "Spend fish to unlock new cats, choose your surfboard, and unlock sparkle trails — with charming pixel art, a gentle retro soundtrack, and chiptune-style sound effects. Runs in your browser on any device. No ads. Just a surfing lil' meow meow.",
            "Godot 4.7, exported to HTML5. The dash and double jump teach themselves in the first minute - no tutorial needed because the best games are simple to learn and fun to master."
          ],
          "image": "images/projects/surfboardcat.webp",
          "imageAlt": "Surfboard Cat title screen with the black cat on a surfboard and Endless, Story, Skins, Daily, Zen and Settings buttons",
          "screenshots": [],
          "links": [
            {
              "label": "Play on itch.io",
              "url": "https://sowninteractive.itch.io/surfboard-cat"
            }
          ],
          "features": [
            "Dash combos, shields and star magnets",
            "Daily challenge runs, a Zen mode, and boss fights",
            "Touch, keyboard and controller input"
          ]
        },
        {
          "id": "churchdecorator",
          "title": "Church Decorator",
          "status": "Released",
          "meta": "HTML5 · Simulation",
          "summary": "A cozy, stress-free interior design sandbox: customize every corner of a sacred space, from towering architectural styles to the gentle flicker of lighting.",
          "description": [
            "Design a sanctuary of your own. Church Decorator is a cozy, stress-free interior design sandbox where you can customize every corner of a sacred space — from towering architectural styles to the gentle flicker of lighting.",
            "Tons of customization: floors, ceiling, glass, lighting, and more."
          ],
          "image": "images/projects/churchdecorator.webp",
          "imageAlt": "Church Decorator scene showing a warmly lit sanctuary with stained glass, candles and wooden pews",
          "screenshots": [],
          "links": [
            {
              "label": "Play on itch.io",
              "url": "https://sowninteractive.itch.io/church-decorator"
            }
          ],
          "features": [
            "Floors, ceiling, glass, lighting, and more",
            "Towering architectural styles",
            "Cozy, stress-free interior design sandbox"
          ]
        }
      ]
    },
    {
      "id": "software",
      "title": "Applications",
      "projects": [
        {
          "id": "chiptunemaker",
          "title": "Chiptune Maker",
          "status": "Live",
          "meta": "Web app · Vanilla JS",
          "summary": "Make retro music in the browser by clicking squares. The grid is constrained to the key and chord, so it sounds right before you know what you're doing.",
          "description": [
            "Make retro music in the browser by clicking squares. The grid is constrained to the key and the chord, so it sounds right before you know what you're doing.",
            "Every note you can place fits the current chord, so the worst case is boring rather than broken. Change the chord and the available notes change with it.",
            "Built with vanilla JavaScript and the Web Audio API — a single file with no dependencies and no build step."
          ],
          "image": "images/projects/chiptunemaker.webp",
          "imageAlt": "Chiptune Maker editor showing section A chords and the Lead and Harmony note grids",
          "screenshots": [],
          "links": [
            {
              "label": "Open app",
              "url": "https://sowninteractive.github.io/chiptunemaker/"
            },
            {
              "label": "Source",
              "url": "https://github.com/sowninteractive/chiptunemaker"
            }
          ],
          "features": [
            "Pick a mood, then press play and edit live",
            "Sixteen-bar sections with lead, harmony, bass and drum lanes",
            "One chord per bar; squares that fit the chord are marked",
            "Echo, tone, evolve and swing, all adjustable",
            "Chain sections into a song with a one-time intro, then export the loop"
          ]
        },
        {
          "id": "sownframes",
          "title": "Sown Frames",
          "status": "Live",
          "meta": "Web app · Canvas",
          "summary": "Turn a still photo into a subtle looping video: paint where things should move, set the amount, and export MP4 or WebM — all in your browser.",
          "description": [
            "Turn a still photo into a subtle looping video. Paint where things should move, set the amount, and export MP4 and WebM — with text and logo overlays baked into the export.",
            "Your photos never leave the browser: no upload, no account, no watermark. Everything runs client-side, and the file is only ever read by your own browser tab.",
            "Built with vanilla JavaScript, Canvas, and the browser's media recording APIs — no dependencies and no build step. Needs a browser with MediaRecorder and Canvas capture (Chrome, Edge and Firefox; older Safari may fail on export)."
          ],
          "image": "images/projects/sownframes.webp",
          "imageAlt": "Sown Frames editor with the Sown Interactive logo in the preview and mood, amount and speed controls",
          "screenshots": [],
          "links": [
            {
              "label": "Open app",
              "url": "https://sowninteractive.github.io/sownframes/"
            },
            {
              "label": "Source",
              "url": "https://github.com/sowninteractive/sownframes"
            }
          ],
          "features": [
            "Mixable motion presets, each with its own amount and speed",
            "A brush for painting exactly where movement happens, and where it doesn't",
            "Text and logo overlays baked into the export",
            "Crop and framing controls",
            "MP4, WebM and poster image, plus a ready-made embed snippet",
            "Optional GIF at a chosen width"
          ]
        },
        {
          "id": "keystoneplanner",
          "title": "Keystone Planner",
          "status": "Live",
          "meta": "Web app · PWA",
          "summary": "The stone that holds the arch: break a goal into steps, pin three for today, and run a focus timer against them — with a reference library of scripture, philosophy and parables beside it.",
          "description": [
            "The stone that holds the arch. Break a goal into steps, pin three for today, run a timer against them — with a reference library of scripture, philosophy and parables beside it.",
            "A client-side, zero-dependency personal dashboard: Daily Focus, a calendar, a reflection notepad, an ambient noise generator, a saved-media hub and a Shrine for favourites. Everything is stored in your browser's localStorage — no account, no server, no telemetry. Export a JSON backup regularly, since clearing site data erases everything.",
            "Built with vanilla JavaScript, a service worker and a web manifest — no dependencies and no build step. Installs as a PWA and works offline; an Android build is available as a WebView wrapper."
          ],
          "image": "images/projects/keystoneplanner.webp",
          "imageAlt": "Keystone Planner dashboard with the Focus Dashboard sidebar, Daily Focus slots, Focus Timer and Goal Engine",
          "screenshots": [],
          "links": [
            {
              "label": "Open app",
              "url": "https://sowninteractive.github.io/keystoneplanner/"
            },
            {
              "label": "Source",
              "url": "https://github.com/sowninteractive/keystoneplanner"
            }
          ],
          "features": [
            "Name a goal, write why it matters, break it into sub-steps",
            "Pin up to three steps to Daily Focus",
            "A focus timer per step, with streaks, stats and a calendar",
            "Favourite any quote, verse or parable into one place",
            "End-of-day review and a reflection notepad",
            "Ambient noise generator and a saved-media hub",
            "Installs as a PWA and works offline"
          ]
        }
      ]
    },
    {
      "id": "websites",
      "title": "Websites",
      "projects": [
        {
          "id": "shroudofturin",
          "title": "Shroud of Turin",
          "status": "Live",
          "meta": "Website · React · TypeScript",
          "summary": "A compendium of 33 lines of evidence drawn from published scientific studies and historical sources, spanning optics, forensic pathology, laser physics, genomics, archaeology and historical custody.",
          "description": [
            "An empirical evidence compendium on the Shroud of Turin: 33 lines of evidence drawn from published scientific studies and historical sources, spanning optics, forensic pathology, laser physics, genomics, archaeology, and historical custody.",
            "Each entry links to its original papers or primary sources, with related studies on every card. Scholarly context notes cover contested findings, including challenges to and defenses of the 1988 radiocarbon dating, and scripture references are integrated throughout.",
            "Built with React 19, TypeScript, Vite, Tailwind CSS, React Router and Radix UI components."
          ],
          "image": "images/projects/shroudofturin.webp",
          "imageAlt": "Shroud of Turin homepage with the headline The Silent Witness to the Miracle of the Resurrection and four evidence stat cards",
          "screenshots": [],
          "links": [
            {
              "label": "Visit site",
              "url": "https://sowninteractive.github.io/shroudofturin/"
            },
            {
              "label": "Source",
              "url": "https://github.com/sowninteractive/shroudofturin"
            }
          ],
          "features": [
            "33 evidence points organized into 6 thematic categories",
            "Search and filter across evidence, forensics, sources and scripture",
            "Source attribution linking to original papers and primary sources",
            "Scholarly context notes on contested findings",
            "Responsive design for mobile, tablet and desktop"
          ]
        },
        {
          "id": "libraryofreason",
          "title": "Library of Reason",
          "status": "Live",
          "meta": "Website · Vanilla JS",
          "summary": "An introduction to libertarian ethics that argues with itself — every case paired with its strongest objection, every claim sourced.",
          "description": [
            "An introduction to libertarian ethics that argues with itself — every case paired with its strongest objection, every claim sourced. Non-aggression, self-ownership and UPB are explained plainly, then critiqued by named reviewers.",
            "Includes three live debates with the best case on both sides, an economics section with the actual studies attached, a peaceful parenting guide with age brackets and scripts, key figures, a glossary, a fifteen-question quiz, further reading, and search across the whole library.",
            "Built with vanilla JavaScript, HTML and CSS — no dependencies and no build step. An independent project, not affiliated with Freedomain Radio."
          ],
          "image": "images/projects/libraryofreason.webp",
          "imageAlt": "Library of Reason homepage with the Reflections on Liberty headline, Start Reading and Test Yourself buttons, and the Introduction section",
          "screenshots": [],
          "links": [
            {
              "label": "Visit site",
              "url": "https://sowninteractive.github.io/libraryofreason/"
            },
            {
              "label": "Source",
              "url": "https://github.com/sowninteractive/libraryofreason"
            }
          ],
          "features": [
            "Non-aggression, self-ownership and UPB explained plainly, then critiqued by named reviewers",
            "Three live debates with the best case on both sides",
            "Economics section with the actual studies attached",
            "Peaceful parenting guide with age brackets and scripts",
            "Key figures, glossary, fifteen-question quiz and further reading",
            "Search across the whole library"
          ]
        },
        {
          "id": "thecalmtarget",
          "title": "The Calm Target",
          "status": "Live",
          "meta": "Website · Vanilla JS",
          "summary": "A survival guide for a hard season: Stoic discipline, CBT tools, Zen attention and Catholic practice, in seven parts — each ending in one small thing to do.",
          "description": [
            "A survival guide for a hard season. Stoic discipline, CBT tools, Zen attention and Catholic practice, in seven parts — each ending in one small thing to do. It does not try to settle what is happening or why; it offers what works either way: a mind that can bear it, a day with order in it, and a faith that holds.",
            "Built to be read one section a day, not in one sitting. The breathing exercise and the Daily Rule are reachable from the top so a reader in a bad moment doesn't have to navigate. Free, no account, no tracking.",
            "Built with HTML, CSS and vanilla JavaScript — no dependencies and no build step. This guide offers philosophy and spiritual companionship; it is not medical advice and does not replace a doctor or priest."
          ],
          "image": "images/projects/thecalmtarget.webp",
          "imageAlt": "The Calm Target homepage with the title, Philosophy as the antidote, intro text and Start here button",
          "screenshots": [],
          "links": [
            {
              "label": "Visit site",
              "url": "https://sowninteractive.github.io/thecalmtarget/"
            },
            {
              "label": "Source",
              "url": "https://github.com/sowninteractive/thecalmtarget"
            }
          ],
          "features": [
            "Seven parts: foundation, Stoic discipline, CBT tools, presence, Catholic wisdom, living well, living it out",
            "One practice per section, sized for a bad day",
            "Printable tool cards: one-page brief, thought record, evening journal, pocket card, prayer card, good-life list",
            "A daily rule that fits on three lines",
            "Guidance on when to see a doctor, a therapist or a priest"
          ]
        }
      ]
    }
  ]
};
