'use strict';

/* ================================================================
   CONFIG — every venue, line of copy, image filename, date, time,
   and duration lives here. swap anything without touching logic.

   notes:
   - images load from ./images/<file>. if a file is missing, the
     card shows its emoji on a gradient instead — never a broken img.
   - any venue may carry closedNights: ['fri'|'sat'|'sun'] and it is
     silently filtered out on those nights.
   - featured: true + glow: '<glows key>' gives a card the traveling
     border light. badge: '...' adds a small chip. pickExtra: '...'
     types one extra line before the usual reaction.
   - typed lines are plain strings; the engine colors them:
       "# ..." comment · "import / from" python · "$ cmd" shell
       "> ..." output (✓ and ▓ auto-green) · "✓ ..." lock · "— ..." sig
   - a line can also be { text: '...', pre: ms } to pause before it.
   ================================================================ */
const CONFIG = {

  /* ---- the fixed weekend ---- */
  nights: [
    { id: 'friday',   label: 'friday',   dow: 'FRI', short: 'fri', shortDate: '7.31', date: '20260731',
      loader: '> loading friday_night.py ...' },
    { id: 'saturday', label: 'saturday', dow: 'SAT', short: 'sat', shortDate: '8.1',  date: '20260801',
      loader: '> loading saturday_night.py ...' },
    { id: 'sunday',   label: 'sunday',   dow: 'SUN', short: 'sun', shortDate: '8.2',  date: '20260802',
      loader: '> loading sunday_night.py ...' },
  ],

  /* ---- start-time chips. "whenever" maps to 9pm on the calendar ---- */
  times: [
    { label: '8pm',      hour: 20, display: '8:00pm' },
    { label: '9pm',      hour: 21, display: '9:00pm' },
    { label: '10pm',     hour: 22, display: '10:00pm' },
    { label: 'whenever', hour: 21, display: 'whenever' },
  ],

  /* ---- scene 1: boot ---- */
  boot: {
    phase1: [
      '# weekend.py — written just for you',
      'import july',
      'from ann_arbor import nick        # inbound ✈️',
      'from nyc import ruby              # the whole point',
      '',
      '$ ./date_protocol.sh --user ruby',
      '> initializing date protocol v2.0 ...',
      '> establishing connection: ann_arbor ↔ nyc',
      '> signal strength: ▓▓▓▓▓▓▓▓▓▓ strong. always has been',
      '> scanning nyc for ruby ... found ✓ (obviously)',
      '> gps lock: upper east side ✓',
      '> identity check required to proceed',
    ],
    authButton: '🔐 authenticate',
    phase2: [
      '> authenticating ruby@mckbook ... ✓',
      '> checking permissions ... ruby: admin. nick: whatever ruby says',
      '> pairing devices: nick + ruby ... paired ✓',
      '> importing inside_jokes.db ... 847 entries loaded',
      '> loading feelings module ... [suppressed for professionalism]',
      '> decrypting weekend files 🔒',
    ],
    decryptDoneLine: '> ██████████ 100% — decrypted ✓',
    postDecrypt: [
      { text: '> 3 nights located: FRI 7.31 / SAT 8.1 / SUN 8.2', pre: 500 },
      '> awaiting input from: ruby',
    ],
    startButton: '▶ initiate date selection sequence',
  },

  /* ---- back card: fills the odd cell in 2-up photo grids ---- */
  backCard: {
    title: '‹ back',
    sub: '// misclicks happen',
  },

  /* ---- card group headers: {DAY} · SELECT: {THING} ---- */
  headers: {
    mode:       'THE VIBE',
    plan:       'THE PLAN',
    hood:       'NEIGHBORHOOD',
    venue:      'VENUE',
    rooftop:    'ROOFTOP',
    restaurant: 'RESTAURANT',
    dance:      'DANCE FLOOR',
    meal:       'THE MENU',
    genre:      'GENRE',
    time:       'START TIME',
    brunchDay:  'BRUNCH DAY',   // no day prefix
    brunch:     'BRUNCH',       // no day prefix
  },

  /* ---- pick reactions: shuffle-bag pools, never twice in a row ---- */
  reactions: {
    general: [
      '> excellent taste. as expected',
      '> yes ma\'am 🫡',
      "> good choice. i was hoping you'd pick that one",
      '> strong pick. this is why i like you',
      "> ok that's a good one",
      '> filed under: good ideas',
      '> noted. and endorsed',
      '> yes. that one. good',
      "> can't argue with that",
      "> see, this is why you're in charge",
      '> locked. nice',
      "> that's the move",
      '> yayyy so decisive',
      '> mm. good instinct',
      '> {insert quip}',
    ],
    dance: [
      "> now we're talking",
      '> we should probably stretch first',
      '> the people will move. because of you',
    ],
    rooftop: [
      '> da roof ‼️',
      '> good. bring a light jacket',
      '> the view approves',
    ],
    bar: [
      '> cock haha. my b that was unprofessional',
      "> good. we're not rushing that one",
    ],
    time: [
      '> noted. nick will be early anyway',
      "> works. it's a date",
      '> time set. this is happening',
    ],
  },

  /* ---- typed after any go-out night locks ---- */
  reservationLine: '> nick will handle the reservation 🔒',

  /* ---- lock line template ---- */
  lockLine: '✓ {day} locked: {what} — {time}',

  /* ---- step A: mode. `wide` spans the full row, `sub` adds a subtitle ---- */
  modes: [
    { id: 'goOut',   title: 'GO OUT',   emoji: '🍸' },
    { id: 'nightIn', title: 'NIGHT IN', emoji: '🏠' },
    { id: 'plan',    title: "RUBY'S CHOICE", emoji: '🎲', wide: true,
      sub: '// skips date_protocol.sh entirely — you pick where we go and what we do. surprise me' },
  ],

  /* ---- ruby's choice: she takes the wheel, protocol stands down ---- */
  planMode: {
    lines: [
      '> u make da plan. say less',
      { text: '> date_protocol.sh — skipped. handing over the keys 🔑', pre: 650 },
      { text: '> whatever she wants. nick will simply show up looking nice', pre: 650 },
    ],
    lockWhat: "ruby's choice",
    summary: { what: "ruby's choice", sub: 'a surprise · her call' },
    emoji: '🎲',
    durH: 3,
    calTitle: "{Day}: Ruby's choice 🎲",
    calDetails: "she's making da plan. nick just shows up — locked in via weekend.py",
  },

  /* ---- step B: the plan (go out) ---- */
  categories: [
    { id: 'bar',     title: 'COCKTAIL / WINE BAR', emoji: '🍸', calEmoji: '🍸' },
    { id: 'rooftop', title: 'ROOFTOP',             emoji: '🌆', calEmoji: '🌆' },
    { id: 'dancing', title: 'DINNER → DANCING',    emoji: '💃', calEmoji: '💃' },
  ],

  /* ---- region gate (bar + dinner→dancing) ---- */
  regions: [
    { id: 'ues',      title: 'UES',      sub: 'your turf' },
    { id: 'downtown', title: 'DOWNTOWN', sub: 'worth the train' },
    { id: 'harlem',   title: 'HARLEM',   sub: "nick's roots" },
  ],

  /* ---- the harlem escalation: tap 1 / tap 2 / tap 3+ (global counter) ---- */
  harlem: [
    ['> really? 🤨', { text: '> rerouting ...', pre: 650 }],
    ['> ruby.', { text: '> rerouting ...', pre: 800 }],
    ["> i'm not mad, i'm just disappointed. rerouting ..."],
  ],

  /* ---- venues ---- */
  venues: {

    /* COCKTAIL / WINE BAR 🍸 — region gated */
    bar: {
      ues: [
        { name: 'Uva', hood: '2nd Ave',
          desc: '// candlelit italian wine bar. the neighborhood standard',
          emoji: '🕯️', img: 'bar-uva.jpg' },
        { name: 'Bar Florine', hood: 'Carnegie Hill',
          desc: "// antique mirrors, the day's pours written on the glass",
          emoji: '🪞', img: 'bar-florine.jpg' },
        { name: 'The Domino Room', hood: 'Yorkville, 85th & 2nd',
          desc: "// candlelit, from another era. named for yeats's secret poets' club",
          emoji: '✒️', img: 'bar-dominoroom.jpg' },
      ],
      downtown: [
        { name: 'Love Thy Neighbor', hood: 'West Village',
          desc: '// no straight lines. a cave with a wasabi gin and tonic',
          emoji: '🌀', img: 'bar-lovethyneighbor.jpg' },
        { name: 'Canto', hood: 'West Village',
          desc: '// rustic italian, artisanal cocktails, tables close enough to conspire',
          emoji: '🍷', img: 'bar-canto.jpg' },
        { name: 'La Compagnie des Vins Surnaturels', hood: 'Nolita',
          desc: '// 1,000 bottles. lighting that makes everyone look good',
          emoji: '🕯️', img: 'bar-compagnie.jpg' },
      ],
    },

    /* ROOFTOP 🌆 — no region gate, all six at once */
    rooftop: [
      { name: 'The Empire Rooftop', hood: 'Lincoln Center',
        desc: '// two terraces, a retractable roof, and that red neon sign',
        emoji: '🌆', img: 'roof-empire.jpg' },
      { name: 'Dear Irving on Broadway', hood: 'Theater District',
        desc: "// 1930s room, garden terrace. a block from nick's door",
        emoji: '🌿', img: 'roof-dibroadway.jpg' },
      { name: 'Jade Rabbit', hood: 'Kimpton Era, 48th St',
        desc: '// rooftop izakaya. wagyu crispy rice at altitude',
        emoji: '🐇', img: 'roof-jaderabbit.jpg',
        closedNights: ['sun'], featured: true, glow: 'jade', badge: '🍜 KITCHEN',
        pickExtra: '> wow great minds huh?' },
      { name: 'Bar Cima', hood: 'Bryant Park',
        desc: '// 29 floors up. velvet, brass, an antique mirrored ceiling',
        emoji: '🪞', img: 'roof-barcima.jpg' },
      { name: 'Rosehill Rooftop', hood: 'NoMad',
        desc: '// lush, luxe, and easy. pizza is allowed up here',
        emoji: '🌹', img: 'roof-rosehill.jpg' },
      { name: 'Guardian at the W', hood: 'Union Square',
        desc: '// 22 stories over the park. graffiti stairwell, gold mural',
        emoji: '✨', img: 'roof-guardian.jpg' },
    ],

    /* DINNER → DANCING 💃 — restaurant is region gated ... */
    dinner: {
      ues: [
        { name: 'Sfoglia', hood: 'Carnegie Hill',
          desc: '// tiny italian, chandeliers, regulars who never leave',
          emoji: '🍝', img: 'dinner-sfoglia.jpg' },
        { name: 'Up Thai', hood: '2nd Ave',
          desc: '// elevated thai street food. warm room, thai cocktails',
          emoji: '🌶️', img: 'dinner-upthai.jpg' },
        { name: "Nightly's", hood: 'UES',
          desc: '// downtown energy that moved uptown',
          emoji: '✨', img: 'dinner-nightlys.jpg' },
      ],
      downtown: [
        { name: 'Il Buco', hood: 'Noho',
          desc: '// rustic farmhouse italian. maybe the best risotto in the city',
          emoji: '🕯️', img: 'dinner-ilbuco.jpg' },
        { name: 'Hanoi House', hood: 'East Village',
          desc: '// husband-and-wife northern vietnamese. soft light, serious pho',
          emoji: '🍜', img: 'dinner-hanoihouse.jpg' },
        { name: "Raf's", hood: 'Noho',
          desc: '// crown molding, distressed mirrors, sepia light',
          emoji: '🥖', img: 'dinner-rafs.jpg' },
      ],
    },

    /* ... the dance floor is always downtown.
       `short` (optional) is used in lock lines / draft / calendar;
       `details` (optional) overrides the calendar details sentence */
    dance: [
      { name: 'Joyface', hood: 'East Village',
        desc: '// 1970s bedroom. disco ball. no further explanation offered',
        emoji: '🪩', img: 'dance-joyface.jpg' },
      { name: 'Ding-A-Ling', hood: 'Alphabet City',
        desc: '// dead until midnight. then very much not',
        emoji: '☎️', img: 'dance-dingaling.jpg' },
      { name: 'The Delancey', hood: 'LES',
        desc: '// three floors, no cover, a roof and a dance floor',
        emoji: '💃', img: 'dance-delancey.jpg' },
      { name: 'we go for a walk and find a bar',
        desc: '// wherever the wind may take us',
        emoji: '🍃', img: 'dance-walk.jpg',
        short: 'a walk & a bar',
        details: 'dinner at {rest}, then a walk to find a bar — wherever the wind takes us' },
    ],
  },

  /* ---- flavor lines around the go-out flows ---- */
  rooftopIntro: [
    '> rooftop detected. region: irrelevant',
    { text: "> we're going where the view is", pre: 550 },
  ],
  dancing: {
    locate: '> locating a dance floor ... 3 found',
    reroute: [
      '> searching ues for a dance floor ... 0 results',
      { text: '> nearest match: harlem', pre: 750 },
      { text: '> ...', pre: 900 },
      { text: "> we're not doing this again. downtown it is", pre: 900 },
    ],
  },

  /* ---- step B': the night-in bundle ---- */
  nightIn: {
    intro: '> loading your night in with nick ...',
    meals: [
      { id: 'steak',  name: 'steak night',      desc: '// cooka da steak',
        emoji: '🥩', img: 'cook-steak.jpg' },
      { id: 'krapow', name: 'pad krapow',       desc: '// thai basil chicken, fried egg on top. 20 minutes of showing off',
        emoji: '🌶️', img: 'cook-krapow.jpg' },
      { id: 'sushi',  name: 'sushi battleship', desc: '// exactly what it sounds like',
        emoji: '🍣', img: 'cook-sushi.jpg' },
    ],
    moviePrompt: '> initiating movie selection sequence',
    genres: [
      { id: 'horror',  name: 'horror',  title: 'HORROR',  emoji: '🔪',
        grad: ['#3a0d16', '#0c0710'] },
      { id: 'comedy',  name: 'comedy',  title: 'COMEDY',  emoji: '😂',
        grad: ['#3d2b0a', '#120d07'] },
      { id: 'romance', name: 'romance', title: 'ROMANCE', emoji: '🌹',
        grad: ['#41102e', '#150819'] },
      { id: 'morbius', name: 'morbius', title: 'MORBIUS', emoji: '🦇',
        grad: ['#2a1440', '#0e0818'], featured: true, glow: 'morbius' },
    ],
    genreLock: '✓ genre locked: {genre} — nick will queue the contenders',
    /* the morbius easter egg replaces the reaction + genre lock */
    morbius: [
      '> morbius. the critically acclaimed film?',
      { text: '> i heard it made a morbillion at the box office ...', pre: 800 },
      { text: "✓ genre locked: morbius. it's morbin time", pre: 750 },
    ],
    iceCream: [
      { text: '> checking dessert options ...', pre: 400 },
      { text: '> ice cream run: included by default 🍦', pre: 700 },
      { text: '> (this was never optional)', pre: 550 },
    ],
  },

  /* ---- featured-card glow colors (must read clearly different) ---- */
  glows: {
    jade: {
      a: 'rgba(64, 224, 168, 0.95)', b: '#eafff6',
      bloom: 'rgba(52, 208, 150, 0.26)', border: 'rgba(64, 224, 168, 0.4)',
    },
    morbius: {
      a: 'rgba(168, 110, 255, 0.95)', b: '#f3e8ff',
      bloom: 'rgba(140, 80, 230, 0.3)', border: 'rgba(168, 110, 255, 0.4)',
    },
  },

  /* ---- brunch bonus round (after sunday locks) ---- */
  brunch: {
    intro: [
      '> three nights locked',
      { text: '> one more thing ...', pre: 700 },
      { text: '> two mornings unaccounted for', pre: 700 },
      { text: "> (friday morning: unavailable. you'll be on da grind)", pre: 600 },
    ],
    days: [
      { id: 'saturday', title: 'SATURDAY', sub: 'aug 1', dow: 'SAT', short: 'sat', shortDate: '8.1', date: '20260801' },
      { id: 'sunday',   title: 'SUNDAY',   sub: 'aug 2', dow: 'SUN', short: 'sun', shortDate: '8.2', date: '20260802' },
    ],
    /* typed before venue cards if sunday brunch + sunday go-out night */
    ambitious: '> sunday: brunch and a night out. ambitious. respected',
    venues: [
      { name: 'Wabi Nori', hood: 'LES',
        desc: '// hand rolls and bottomless sake mimosas. 90 minutes. pace yourself',
        emoji: '🍣', img: 'brunch-wabinori.jpg' },
      { name: 'Glass Ceiling', hood: 'NoMad',
        desc: '// $35 bottomless, under a retractable glass roof, empire state building included',
        emoji: '🥂', img: 'brunch-glassceiling.jpg' },
    ],
    lockLine: '✓ {day} brunch locked: {venue} — 11:00am',
    display: '11:00am',
    hour: 11,          // fixed start, no time chips
    durH: 2,           // 11:00 → 13:00 on the calendar
    /* the self-correcting beat, typed then visibly backspaced away */
    missYou: '> i miss you so much ahhhhh',
    lockIn: '> fuck. lemme lock in',
    calTitle: '{Day}: Brunch at {venue} w/ Nick 🥂',
    calDetails: 'bottomless. 90 minutes. pace yourself',
  },

  /* ---- scene 5: draft review ---- */
  draft: {
    header: '> weekend.draft — review before commit',
    subtitle: '> take your time. no wrong answers (except harlem)',
    editLabel: '[ edit ]',
    runBackButton: '↻ run it back',
    lockButton: '🔒 lock it in',
    wipeConfirm: "> wipe all selections and start over? she's thorough. respect. [y/n]",
    wipeYes: '> wiping ... done. from the top',
    wipeNo: '> good call. as you were',
  },

  /* ---- scene 6: finale ---- */
  finale: {
    compile: [
      '> compiling weekend ... this is the good part',
      { text: '> daytime_activities.py — museums, thrifting ... intentionally left unscheduled', pre: 650 },
      { text: "> (we'll figure those out together)", pre: 500 },
    ],
    ticketTitle: 'YOUR WEEKEND WITH NICK',
    ticketDates: 'JUL 31 – AUG 2',
    stub: 'NICK + RUBY',
    ticketComment: '// i love you btw <3',
    calButton: '📅 add {day} to google calendar',
    brunchCalButton: '📅 add brunch to google calendar',
    outro: [
      { text: '✓ weekend locked. see you soon <3', pre: 400 },
      { text: '> p.s. you can rerun this site anytime. the answer will still be yes', pre: 900 },
      { text: '— nick', pre: 800 },
    ],
  },

  /* ---- send to nick / receive view ---- */
  share: {
    button: '📤 send to nick',
    text: 'my weekend is locked in 🔒',
    toast: '> link copied. paste it to nick',
  },
  receive: {
    lines: [
      '> incoming transmission from ruby ...',
      { text: '> decoding ...', pre: 600 },
    ],
    doneLine: '> ██████████ 100% — decoded ✓',
    ticketTitle: "RUBY'S WEEKEND WITH NICK",
    final: '✓ she chose. now go book it',
  },

  /* ---- persistent countdown footer ---- */
  countdown: {
    target: '2026-07-30T21:00:00-04:00',   // nick lands. offset hardcoded
    prefix: '> nick arrives in ',
    arrived: '> nick has arrived. close your laptop.',
  },

  /* ---- google calendar (template links, no api) ---- */
  calendar: {
    base: 'https://calendar.google.com/calendar/render?action=TEMPLATE',
    durations: { bar: 2, rooftop: 2, dancing: 4, nightIn: 3 },   // hours
    titleOut:   '{Day}: {venue} w/ Nick {emoji}',
    titleDance: '{Day}: {rest} → {dance} w/ Nick 💃',
    titleIn:    '{Day}: night in w/ Nick 🏠',
    detailsOut:   'locked in via weekend.py',
    detailsDance: 'dinner at {rest}, then dancing at {dance} — locked in via weekend.py',
    detailsIn:    '{meal} + {genre} + ice cream 🍦 — locked in via weekend.py',
  },

  /* ---- fallback gradients for image cards, per group ---- */
  gradients: {
    bar:     ['#3a1424', '#140716'],
    rooftop: ['#122642', '#0a0f1e'],
    dinner:  ['#33270f', '#140d08'],
    dance:   ['#33102e', '#120818'],
    cook:    ['#33200e', '#150b08'],
    brunch:  ['#33250e', '#14100a'],
    nightIn: ['#1c1233', '#0d0916'],
  },
};

/* ================================================================
   engine — nothing below needs editing to swap content
   ================================================================ */

const $ = (sel) => document.querySelector(sel);
const termBody = $('#termBody');
const termOut = $('#termOut');
const progressEl = $('#progress');
const ticketArea = $('#ticketArea');

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* in-memory state — no storage anywhere */
const state = {
  scene: 'boot',
  nights: [null, null, null],   // resolved picks per night
  brunch: null,                 // { day, venue }
  flow: null,                   // current night flow: { i, editing, sel }
  harlemTaps: 0,                // GLOBAL — survives back-outs and reruns
};

/* step stack for the current scene: [{ fn, block }] — powers < back */
let uiStack = [];

let isTyping = false;
let skipTyping = false;

/* tapping the terminal mid-type completes the current block */
termBody.addEventListener('pointerdown', () => {
  if (isTyping) skipTyping = true;
});

/* ---------------- tiny utils ---------------- */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const p2 = (x) => String(x).padStart(2, '0');
const fmt = (tpl, map) => tpl.replace(/\{(\w+)\}/g, (_, k) => (k in map ? map[k] : `{${k}}`));

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function graphemes(s) {
  if (window.Intl && Intl.Segmenter) {
    return [...new Intl.Segmenter().segment(s)].map((x) => x.segment);
  }
  return [...s];
}

function scrollBottom() {
  termBody.scrollTop = termBody.scrollHeight;
  if (state.scene === 'finale' || state.scene === 'receive') {
    window.scrollTo({ top: document.body.scrollHeight });
  }
}

/* keep a freshly rendered group in view — header near the top of the
   viewport so a card group never renders below the fold */
function scrollToEl(el) {
  const top = Math.max(0, Math.min(el.offsetTop - 10, termBody.scrollHeight - termBody.clientHeight));
  termBody.scrollTo({ top, behavior: REDUCED ? 'auto' : 'smooth' });
}

/* ---------------- shuffle-bag reactions ---------------- */

const reactionBags = {};
const lastReaction = {};

function drawReaction(pool = 'general') {
  const src = CONFIG.reactions[pool] || CONFIG.reactions.general;
  let bag = reactionBags[pool];
  if (!bag || bag.length === 0) {
    bag = [...src];
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    // never the same line twice in a row across bag refills
    if (bag.length > 1 && bag[0] === lastReaction[pool]) {
      [bag[0], bag[1]] = [bag[1], bag[0]];
    }
    reactionBags[pool] = bag;
  }
  const line = bag.shift();
  lastReaction[pool] = line;
  return line;
}

/* ---------------- confetti ---------------- */

function boom(opts) {
  if (REDUCED || typeof confetti === 'undefined') return;
  confetti(Object.assign({ disableForReducedMotion: true }, opts));
}

function burstAt(el, count = 26) {
  const r = el.getBoundingClientRect();
  boom({
    particleCount: count,
    spread: 55,
    startVelocity: 22,
    ticks: 90,
    scalar: 0.85,
    origin: {
      x: (r.left + r.width / 2) / window.innerWidth,
      y: (r.top + r.height / 2) / window.innerHeight,
    },
  });
}

function bigBoom() {
  boom({ particleCount: 130, spread: 95, origin: { y: 0.55 } });
  setTimeout(() => boom({ particleCount: 70, angle: 60, spread: 70, origin: { x: 0, y: 0.7 } }), 260);
  setTimeout(() => boom({ particleCount: 70, angle: 120, spread: 70, origin: { x: 1, y: 0.7 } }), 480);
}

/* the ticket-reveal celebration: immediate bloom + sustained rain.
   even under reduced-motion the reveal gets one gentle burst */
function ticketConfetti() {
  if (typeof confetti === 'undefined') return;
  if (REDUCED) {
    confetti({ particleCount: 70, spread: 85, startVelocity: 28, ticks: 100, origin: { y: 0.45 } });
    return;
  }
  bigBoom();
  const until = Date.now() + 2300;
  (function frame() {
    confetti({ particleCount: 4, angle: 60, spread: 55, startVelocity: 40, ticks: 120, origin: { x: 0, y: 0.7 } });
    confetti({ particleCount: 4, angle: 120, spread: 55, startVelocity: 40, ticks: 120, origin: { x: 1, y: 0.7 } });
    if (Date.now() < until) requestAnimationFrame(frame);
  })();
}

/* sustained side-cannon volley for the very end */
function endConfetti() {
  if (REDUCED || typeof confetti === 'undefined') return;
  boom({ particleCount: 110, spread: 100, startVelocity: 34, origin: { y: 0.65 } });
  const until = Date.now() + 2800;
  (function frame() {
    confetti({ particleCount: 5, angle: 60, spread: 58, startVelocity: 42, ticks: 130, origin: { x: 0, y: 0.8 } });
    confetti({ particleCount: 5, angle: 120, spread: 58, startVelocity: 42, ticks: 130, origin: { x: 1, y: 0.8 } });
    if (Date.now() < until) requestAnimationFrame(frame);
  })();
}

/* ---------------- syntax highlighting ---------------- */

function outSpans(escaped, cls = 'c-out') {
  return escaped.split(/(✓|[▓█]+)/).map((p) => {
    if (!p) return '';
    if (p === '✓') return '<span class="c-ok">✓</span>';
    if (/^[▓█]+$/.test(p)) return `<span class="c-bar">${p}</span>`;
    return `<span class="${cls}">${p}</span>`;
  }).join('');
}

function highlight(raw) {
  let m;
  if (raw.startsWith('#')) {
    return `<span class="c-com">${esc(raw)}</span>`;
  }
  if ((m = raw.match(/^import\s+(.+)$/))) {
    return `<span class="c-kw">import</span><span class="c-out"> </span><span class="c-fn">${esc(m[1])}</span>`;
  }
  if ((m = raw.match(/^from\s+(\S+)\s+import\s+(\S+)(\s*)(#.*)?$/))) {
    return `<span class="c-kw">from</span><span class="c-out"> </span><span class="c-fn">${esc(m[1])}</span>` +
      `<span class="c-out"> </span><span class="c-kw">import</span><span class="c-out"> </span>` +
      `<span class="c-str">${esc(m[2])}</span><span class="c-out">${m[3] || ''}</span>` +
      (m[4] ? `<span class="c-com">${esc(m[4])}</span>` : '');
  }
  if ((m = raw.match(/^\$\s+(\S+)(.*)$/))) {
    return `<span class="c-sh">$</span><span class="c-out"> </span><span class="c-fn">${esc(m[1])}</span>` +
      `<span class="c-str">${esc(m[2])}</span>`;
  }
  if (raw.startsWith('✓')) {
    return `<span class="c-ok">✓</span>${outSpans(esc(raw.slice(1)), 'c-lock')}`;
  }
  if (raw.startsWith('> ')) {
    return `<span class="c-prompt">&gt; </span>${outSpans(esc(raw.slice(2)))}`;
  }
  if (raw.startsWith('— ')) {
    return `<span class="c-sig">${esc(raw)}</span>`;
  }
  return outSpans(esc(raw));
}

function segmentize(html) {
  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  const segs = [];
  tpl.content.childNodes.forEach((n) => {
    const text = n.textContent;
    if (!text) return;
    segs.push({ cls: n.nodeType === 3 ? null : n.className, text });
  });
  return segs;
}

/* ---------------- typewriter ---------------- */

let cursorEl = null;
function getCursor() {
  if (!cursorEl) {
    cursorEl = document.createElement('span');
    cursorEl.className = 'cursor';
  }
  return cursorEl;
}

function charDelay(soFar) {
  if (soFar.endsWith('...')) return 230;
  if (Math.random() < 0.03) return 95;
  return 13 + Math.random() * 26;
}

async function typeLine(raw, target = termOut) {
  const div = document.createElement('div');
  div.className = 'line';
  target.appendChild(div);

  if (raw === '') {
    div.innerHTML = '&nbsp;';
    scrollBottom();
    return div;
  }

  const html = highlight(raw);
  if (REDUCED || skipTyping) {
    div.innerHTML = html;
    div.appendChild(getCursor());
    scrollBottom();
    return div;
  }

  const cur = getCursor();
  for (const seg of segmentize(html)) {
    const span = document.createElement('span');
    if (seg.cls) span.className = seg.cls;
    div.appendChild(span);
    div.appendChild(cur);
    let typed = '';
    for (const ch of graphemes(seg.text)) {
      if (skipTyping) break;
      typed += ch;
      span.textContent = typed;
      scrollBottom();
      await sleep(charDelay(typed));
    }
    span.textContent = seg.text;
  }
  div.appendChild(cur);
  scrollBottom();
  return div;
}

/* lines: array of strings or { text, pre } */
async function typeLines(lines, target = termOut) {
  isTyping = true;
  skipTyping = false;
  let last = null;
  for (const line of lines) {
    const raw = typeof line === 'string' ? line : line.text;
    const pre = typeof line === 'string' ? 0 : (line.pre || 0);
    if (pre && !skipTyping && !REDUCED) await sleep(pre);
    last = await typeLine(raw, target);
    if (!skipTyping && !REDUCED) await sleep(110 + Math.random() * 130);
  }
  isTyping = false;
  skipTyping = false;
  return last;
}

/* erase a typed line character by character (visible backspacing) */
async function eraseLine(div) {
  isTyping = true;
  const cur = getCursor();
  div.appendChild(cur);
  const spans = [...div.querySelectorAll('span')].filter((s) => !s.classList.contains('cursor'));
  for (let i = spans.length - 1; i >= 0; i--) {
    const g = graphemes(spans[i].textContent);
    while (g.length) {
      if (skipTyping) break;
      g.pop();
      spans[i].textContent = g.join('');
      await sleep(15 + Math.random() * 20);
    }
    spans[i].remove();
    if (skipTyping) break;
  }
  div.remove();
  isTyping = false;
  skipTyping = false;
}

/* ---------------- decrypt / decode progress bar ---------------- */

async function progressBar(target, doneLine, quick = false) {
  isTyping = true;
  const div = document.createElement('div');
  div.className = 'line';
  div.innerHTML =
    '<span class="c-prompt">&gt; </span><span class="c-out">[</span>' +
    '<span class="c-bar" data-bar></span><span class="c-out">]</span>' +
    '<span class="c-out" data-pct>   0%</span>';
  target.appendChild(div);
  div.appendChild(getCursor());

  const barEl = div.querySelector('[data-bar]');
  const pctEl = div.querySelector('[data-pct]');
  const render = (p) => {
    const blocks = Math.floor(p / 10);
    barEl.textContent = '▓'.repeat(blocks) + '░'.repeat(10 - blocks);
    pctEl.textContent = '  ' + String(p).padStart(3) + '%';
  };
  render(0);
  scrollBottom();

  if (!REDUCED) {
    let p = 0;
    while (p < 100) {
      if (skipTyping) break;
      await sleep(quick ? 60 + Math.random() * 80 : 130 + Math.random() * 170);
      p = Math.min(100, p + 3 + Math.floor(Math.random() * 11));
      render(p);
    }
  }

  div.innerHTML = highlight(doneLine);
  div.appendChild(getCursor());
  isTyping = false;
  skipTyping = false;
  scrollBottom();
  if (!REDUCED) await sleep(350);
}

/* ---------------- countdown footer ---------------- */

let cdTimer = null;
function showCountdown() {
  const el = $('#countdown');
  if (!el.hidden) return;
  el.hidden = false;
  requestAnimationFrame(() => el.classList.add('show'));
  const target = new Date(CONFIG.countdown.target).getTime();
  const txt = $('#cdText');
  const tick = () => {
    const ms = target - Date.now();
    if (ms <= 0) {
      txt.textContent = CONFIG.countdown.arrived;
      clearInterval(cdTimer);
      return;
    }
    const s = Math.floor(ms / 1000);
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    txt.textContent = `${CONFIG.countdown.prefix}${d}d ${p2(h)}h ${p2(m)}m ${p2(s % 60)}s`;
  };
  tick();
  cdTimer = setInterval(tick, 1000);
}

/* ---------------- image preloading + fallbacks ---------------- */

function allImageFiles() {
  const files = [];
  const v = CONFIG.venues;
  [...v.bar.ues, ...v.bar.downtown, ...v.rooftop,
   ...v.dinner.ues, ...v.dinner.downtown, ...v.dance,
   ...CONFIG.nightIn.meals, ...CONFIG.brunch.venues]
    .forEach((x) => { if (x.img) files.push(x.img); });
  return files;
}

function preloadImages() {
  allImageFiles().forEach((f) => {
    const img = new Image();
    img.src = 'images/' + f;
  });
}

/* wire every <img> inside root: fade in on load, remove on error
   (the emoji gradient underneath is the fallback) */
function wireImages(root) {
  root.querySelectorAll('img').forEach((img) => {
    img.addEventListener('load', () => img.classList.add('on'));
    img.addEventListener('error', () => img.remove());
    if (img.complete) {
      if (img.naturalWidth > 0) img.classList.add('on');
      else img.remove();
    }
  });
}

/* dance floors may carry a `short` label for lock lines / draft / calendar */
const danceLabel = (d) => (d.short || d.name).toLowerCase();

/* closedNights filter: a venue closed on this night never renders */
function openOn(list, shortDay) {
  return list.filter((v) => !(v.closedNights || []).includes(shortDay));
}

/* ---------------- blocks & steps (persistent history + back) ---------------- */

function newBlock() {
  const b = document.createElement('div');
  b.className = 'block';
  termOut.appendChild(b);
  return b;
}

/* register a step so < back can rewind to it */
function beginStep(fn) {
  const block = newBlock();
  uiStack.push({ fn, block });
  return block;
}

async function animateOut(els) {
  els = els.filter(Boolean);
  if (!REDUCED) {
    els.forEach((el) => el.classList.add('out'));
    await sleep(210);
  }
  els.forEach((el) => el.remove());
}

/* rewind one step: drop current + previous blocks, re-run previous */
let backBusy = false;
async function goBack() {
  if (backBusy || isTyping) return;
  backBusy = true;
  const cur = uiStack.pop();
  const prev = uiStack.pop();
  await animateOut([cur && cur.block, prev && prev.block]);
  backBusy = false;
  if (prev) prev.fn();
}

/* rewind out of the whole flow (editing: back from first step → draft) */
async function backOutTo(fn) {
  if (backBusy || isTyping) return;
  backBusy = true;
  const cur = uiStack.pop();
  await animateOut([cur && cur.block]);
  backBusy = false;
  fn();
}

/* page turn between scenes: output slides up + out, then clears */
async function pageTurn() {
  if (!REDUCED && termOut.childNodes.length) {
    termOut.classList.add('turn');
    await sleep(300);
  }
  termOut.classList.remove('turn');
  termOut.innerHTML = '';
  termBody.scrollTop = 0;
  uiStack = [];
}

/* ---------------- choice groups ---------------- */

/* renders header + cards into `block`. opts:
   { kind, header, back: 'step'|fn|null, items, render, onPick } */
function showChoices(block, opts) {
  const group = document.createElement('div');
  group.className = 'group';

  const goBackNow = () => {
    if (opts.back === 'step') goBack();
    else backOutTo(opts.back);
  };

  // odd-count 2-up photo grids get a back CARD in the empty cell
  // (evens the grid + a big misclick escape hatch); otherwise a top link
  const useBackCard = !!opts.back && opts.kind === 'photo' && opts.items.length % 2 === 1;

  if (opts.back && !useBackCard) {
    const bl = document.createElement('button');
    bl.className = 'back-link';
    bl.innerHTML = '&lsaquo; back';
    bl.addEventListener('click', goBackNow);
    group.appendChild(bl);
  }

  if (opts.header) {
    const h = document.createElement('div');
    h.className = 'group-head';
    h.textContent = opts.header;
    group.appendChild(h);
  }

  const wrap = document.createElement('div');
  wrap.className = 'cards cards-' + (opts.kind || 'list');
  let done = false;

  opts.items.forEach((item, i) => {
    const unit = document.createElement('div');
    unit.className = 'card-unit' + (item.wide ? ' unit-wide' : '');
    unit.style.animationDelay = (opts.header ? 100 : 0) + i * 150 + 'ms';

    const c = document.createElement('button');
    c.className = 'card card-' + (opts.kind || 'list');

    if (item.grad) {
      const grad = `linear-gradient(150deg, ${item.grad[0]}, ${item.grad[1]})`;
      if (item.featured) c.style.setProperty('--card-grad', grad);
      else c.style.background = grad;
    }
    if (item.featured) {
      const glow = CONFIG.glows[item.glow] || CONFIG.glows.morbius;
      c.classList.add('card-feat');
      c.style.setProperty('--glow-a', glow.a);
      c.style.setProperty('--glow-b', glow.b);
      c.style.setProperty('--glow-bloom', glow.bloom);
      c.style.setProperty('--glow-border', glow.border);
    }

    c.innerHTML = opts.render(item) +
      (item.badge ? `<span class="card-badge">${esc(item.badge)}</span>` : '');
    unit.appendChild(c);

    // description caption sits right beneath the card
    if (opts.caption) {
      const capText = opts.caption(item);
      if (capText) {
        const cap = document.createElement('div');
        cap.className = 'card-caption';
        cap.textContent = capText;
        unit.appendChild(cap);
      }
    }

    c.addEventListener('click', async () => {
      if (done) return;
      done = true;
      if (item.deny) {                       // harlem: shake, no glow
        c.classList.add('shake');
        await sleep(REDUCED ? 0 : 420);
        opts.onPick(item, c, group);
        return;
      }
      // Q&A settles into history: picked glows, rest fade + shrink
      group.classList.add('settled');
      const back = group.querySelector('.back-link');
      if (back) back.remove();
      wrap.querySelectorAll('.card-unit').forEach((u) => {
        if (u === unit) return;
        const card = u.querySelector('.card');
        if (card) card.classList.add('dim');
        const cc = u.querySelector('.card-caption');
        if (cc) cc.classList.add('dim');
      });
      c.classList.add('picked');
      burstAt(c);
      await sleep(REDUCED ? 0 : 600);
      opts.onPick(item, c, group);
    });
    wrap.appendChild(unit);
  });

  if (useBackCard) {
    const unit = document.createElement('div');
    unit.className = 'card-unit';
    unit.style.animationDelay = (opts.header ? 100 : 0) + opts.items.length * 150 + 'ms';
    const c = document.createElement('button');
    c.className = 'card card-back';
    c.innerHTML = `<span class="card-big">${esc(CONFIG.backCard.title)}</span>` +
      `<span class="card-sub">${esc(CONFIG.backCard.sub)}</span>`;
    c.addEventListener('click', () => { if (!done) goBackNow(); });
    unit.appendChild(c);
    wrap.appendChild(unit);
  }

  group.appendChild(wrap);
  block.appendChild(group);
  wireImages(wrap);
  scrollToEl(group);
  return group;
}

function showButton(block, label, cls, onTap) {
  const b = document.createElement('button');
  b.className = 'term-btn' + (cls ? ' ' + cls : '');
  b.textContent = label;
  b.addEventListener('click', () => {
    b.classList.add('dissolve');
    b.disabled = true;
    setTimeout(() => { if (b.parentNode) b.remove(); }, 380);
    onTap();
  });
  block.appendChild(b);
  scrollBottom();
  return b;
}

/* header text helper: FRI · SELECT: THE VIBE ── */
function hdr(key, withDay = true) {
  const thing = CONFIG.headers[key];
  if (withDay && state.flow) {
    return `${CONFIG.nights[state.flow.i].dow} · SELECT: ${thing}`;
  }
  return `SELECT: ${thing}`;
}

/* one extra line (jade rabbit) + a shuffle-bag reaction */
async function react(block, pool = 'general', item = null) {
  const lines = [];
  if (item && item.pickExtra) lines.push(item.pickExtra);
  lines.push(drawReaction(pool));
  await typeLines(lines, block);
}

/* ---------------- progress line ---------------- */

function updateProgress() {
  progressEl.hidden = false;
  progressEl.innerHTML = CONFIG.nights.map((n, i) => {
    const done = !!state.nights[i];
    const now = state.flow && state.flow.i === i;
    const cls = done ? 'p-done' : now ? 'p-now' : '';
    return `<span class="${cls}">${n.short} ${done ? '●' : '○'}</span>`;
  }).join('');
}

/* ================================================================
   scene 1 — boot
   ================================================================ */

async function runBoot() {
  preloadImages();
  const b1 = newBlock();
  await typeLines(CONFIG.boot.phase1, b1);
  showButton(b1, CONFIG.boot.authButton, 'btn-auth', async () => {
    const b2 = newBlock();
    await typeLines(CONFIG.boot.phase2, b2);
    await progressBar(b2, CONFIG.boot.decryptDoneLine);
    showCountdown();                       // fades in the instant it hits 100%
    await typeLines(CONFIG.boot.postDecrypt, b2);
    showButton(b2, CONFIG.boot.startButton, 'btn-start', () => {
      startNight(0);
    });
  });
}

/* ================================================================
   scenes 2–4 — the nights
   ================================================================ */

async function startNight(i, editing = false) {
  state.scene = 'night';
  state.flow = { i, editing, sel: {} };
  await pageTurn();
  updateProgress();
  await typeLines([CONFIG.nights[i].loader], newBlock());
  stepMode();
}

/* --- the vibe --- */
async function stepMode() {
  const f = state.flow;
  const block = beginStep(stepMode);
  showChoices(block, {
    kind: 'mode',
    header: hdr('mode'),
    back: f.editing ? () => showDraft() : null,
    items: CONFIG.modes,
    render: (m) => `<span class="card-big">${m.title} ${m.emoji}</span>` +
      (m.sub ? `<span class="card-sub">${esc(m.sub)}</span>` : ''),
    onPick: async (m) => {
      f.sel = { mode: m.id };
      if (m.id === 'plan') {                 // she takes the wheel — no reaction needed
        await typeLines(CONFIG.planMode.lines, block);
        stepTime();
        return;
      }
      await react(block);
      if (m.id === 'goOut') stepPlan();
      else stepMeal();
    },
  });
}

/* --- the plan (go out) --- */
async function stepPlan() {
  const f = state.flow;
  const block = beginStep(stepPlan);
  showChoices(block, {
    kind: 'cat',
    header: hdr('plan'),
    back: 'step',
    items: CONFIG.categories,
    render: (c) => `<span class="card-big">${c.title} ${c.emoji}</span>`,
    onPick: async (c) => {
      f.sel = { mode: 'goOut', category: c };
      await react(block);
      if (c.id === 'rooftop') stepRooftop();
      else stepHood();
    },
  });
}

/* --- neighborhood gate (bar + dancing), with the harlem loop --- */
async function stepHood() {
  const block = beginStep(stepHood);
  renderHoodGroup(block);
}

function renderHoodGroup(block) {
  const f = state.flow;
  const items = CONFIG.regions.map((r) =>
    r.id === 'harlem' ? Object.assign({ deny: true }, r) : r
  );
  showChoices(block, {
    kind: 'region',
    header: hdr('hood'),
    back: 'step',
    items,
    render: (r) => `<span class="card-big">${r.title}</span><span class="card-sub">${r.sub}</span>`,
    onPick: async (r, card, group) => {
      if (r.id === 'harlem') {
        state.harlemTaps++;                  // global — never resets
        const idx = Math.min(state.harlemTaps, CONFIG.harlem.length) - 1;
        await typeLines(CONFIG.harlem[idx], block);
        await animateOut([group]);
        renderHoodGroup(block);              // re-render, forever if she insists
        return;
      }
      f.sel.region = r;
      await react(block);
      if (f.sel.category.id === 'bar') stepBarVenue();
      else stepRestaurant();
    },
  });
}

/* --- bar venue --- */
async function stepBarVenue() {
  const f = state.flow;
  const block = beginStep(stepBarVenue);
  showChoices(block, {
    kind: 'photo',
    header: hdr('venue'),
    back: 'step',
    items: openOn(CONFIG.venues.bar[f.sel.region.id], CONFIG.nights[f.i].short),
    render: (v) => venueCardHTML(v, 'bar'),
    caption: (v) => v.desc,
    onPick: async (v) => {
      f.sel.venue = v;
      await react(block, 'bar', v);
      stepTime();
    },
  });
}

/* --- rooftop: skips the region gate entirely --- */
async function stepRooftop() {
  const f = state.flow;
  const block = beginStep(stepRooftop);
  await typeLines(CONFIG.rooftopIntro, block);
  showChoices(block, {
    kind: 'photo',
    header: hdr('rooftop'),
    back: 'step',
    items: openOn(CONFIG.venues.rooftop, CONFIG.nights[f.i].short),
    render: (v) => venueCardHTML(v, 'rooftop'),
    caption: (v) => v.desc,
    onPick: async (v) => {
      f.sel.venue = v;
      await react(block, 'rooftop', v);
      stepTime();
    },
  });
}

/* --- dinner → dancing: restaurant first ... --- */
async function stepRestaurant() {
  const f = state.flow;
  const block = beginStep(stepRestaurant);
  showChoices(block, {
    kind: 'photo',
    header: hdr('restaurant'),
    back: 'step',
    items: openOn(CONFIG.venues.dinner[f.sel.region.id], CONFIG.nights[f.i].short),
    render: (v) => venueCardHTML(v, 'dinner'),
    caption: (v) => v.desc,
    onPick: async (v) => {
      f.sel.rest = v;
      await react(block, 'general', v);
      stepDance();
    },
  });
}

/* --- ... then the dance floor (always downtown) --- */
async function stepDance() {
  const f = state.flow;
  const block = beginStep(stepDance);
  if (f.sel.region.id === 'ues') {
    await typeLines(CONFIG.dancing.reroute, block);   // her dinner stands; dancing reroutes
  } else {
    await typeLines([CONFIG.dancing.locate], block);
  }
  showChoices(block, {
    kind: 'photo',
    header: hdr('dance'),
    back: 'step',
    items: openOn(CONFIG.venues.dance, CONFIG.nights[f.i].short),
    render: (v) => venueCardHTML(v, 'dance'),
    caption: (v) => v.desc,
    onPick: async (v) => {
      f.sel.dance = v;
      await react(block, 'dance', v);
      stepTime();
    },
  });
}

/* full-bleed photo card: image fills the card, scrim keeps the
   overlaid name/hood readable, emoji gradient shows if the photo fails */
function venueCardHTML(v, gradKey) {
  const [g0, g1] = CONFIG.gradients[gradKey] || CONFIG.gradients.nightIn;
  const imgTag = v.img
    ? `<img src="images/${esc(v.img)}" alt="" loading="lazy">`
    : '';
  return `<span class="photo-bg" style="background:linear-gradient(135deg,${g0},${g1})">` +
    `<span class="m-emoji">${v.emoji}</span>${imgTag}</span>` +
    `<span class="photo-scrim"></span>` +
    `<span class="photo-text">` +
    `<span class="card-name">${esc(v.name)}</span>` +
    (v.hood ? `<span class="card-hood">${esc(v.hood)}</span>` : '') +
    `</span>`;
}

/* --- night in: menu, movie, ice cream --- */
async function stepMeal() {
  const f = state.flow;
  const block = beginStep(stepMeal);
  await typeLines([CONFIG.nightIn.intro], block);
  showChoices(block, {
    kind: 'photo',
    header: hdr('meal'),
    back: 'step',
    items: openOn(CONFIG.nightIn.meals, CONFIG.nights[f.i].short),
    render: (m) => venueCardHTML(m, 'cook'),
    caption: (m) => m.desc,
    onPick: async (m) => {
      f.sel.meal = m;
      await react(block);
      stepGenre();
    },
  });
}

async function stepGenre() {
  const f = state.flow;
  const block = beginStep(stepGenre);
  await typeLines([CONFIG.nightIn.moviePrompt], block);
  showChoices(block, {
    kind: 'genre',
    header: hdr('genre'),
    back: 'step',
    items: CONFIG.nightIn.genres,
    render: (g) => `<span class="g-emoji">${g.emoji}</span><span class="card-big">${g.title}</span>`,
    onPick: async (g) => {
      f.sel.genre = g;
      if (g.id === 'morbius') {
        await typeLines(CONFIG.nightIn.morbius, block);   // no reaction. it's morbin time
      } else {
        await react(block);
        await typeLines([fmt(CONFIG.nightIn.genreLock, { genre: g.name })], block);
      }
      await typeLines(CONFIG.nightIn.iceCream, block);
      stepTime();
    },
  });
}

/* --- start time --- */
async function stepTime() {
  const f = state.flow;
  const block = beginStep(stepTime);
  showChoices(block, {
    kind: 'chips',
    header: hdr('time'),
    back: 'step',
    items: CONFIG.times,
    render: (t) => `<span class="card-big">${t.label}</span>`,
    onPick: async (t) => {
      f.sel.time = t;
      await react(block, 'time');
      lockNight();
    },
  });
}

/* --- lock the night --- */
async function lockNight() {
  const f = state.flow;
  const night = CONFIG.nights[f.i];
  const s = f.sel;
  let what;
  if (s.mode === 'nightIn') what = `${s.meal.name} + ${s.genre.name} + 🍦`;
  else if (s.mode === 'plan') what = CONFIG.planMode.lockWhat;
  else if (s.category.id === 'dancing') what = `${s.rest.name.toLowerCase()} → ${danceLabel(s.dance)}`;
  else what = s.venue.name.toLowerCase();

  const block = newBlock();
  await typeLines([fmt(CONFIG.lockLine, {
    day: night.label, what, time: s.time.display,
  })], block);
  if (s.mode === 'goOut') {
    await typeLines([CONFIG.reservationLine], block);
  }

  state.nights[f.i] = Object.assign({}, s);
  updateProgress();
  boom({ particleCount: 45, spread: 70, startVelocity: 28, origin: { y: 0.6 } });

  const wasEditing = f.editing;
  const idx = f.i;
  await sleep(REDUCED ? 350 : 1200);

  if (wasEditing) showDraft();
  else if (idx < CONFIG.nights.length - 1) startNight(idx + 1);
  else if (!state.brunch) brunchScene();
  else showDraft();
}

/* ================================================================
   scene 4.5 — brunch bonus round
   ================================================================ */

async function brunchScene(editing = false) {
  state.scene = 'brunch';
  state.flow = null;
  await pageTurn();
  updateProgress();
  if (!editing) {
    await typeLines(CONFIG.brunch.intro, newBlock());
  }
  stepBrunchDay(editing);
}

function stepBrunchDay(editing = false) {
  const block = beginStep(() => stepBrunchDay(editing));
  showChoices(block, {
    kind: 'region',
    header: hdr('brunchDay', false),
    back: editing ? () => showDraft() : null,
    items: CONFIG.brunch.days,
    render: (d) => `<span class="card-big">${d.title}</span><span class="card-sub">${d.sub}</span>`,
    onPick: async (d) => {
      await react(block);
      stepBrunchVenue(d, editing);
    },
  });
}

async function stepBrunchVenue(day, editing) {
  const block = beginStep(() => stepBrunchVenue(day, editing));
  // sunday brunch + sunday night out = a full send
  const sundayNight = state.nights[2];
  if (day.id === 'sunday' && sundayNight && sundayNight.mode === 'goOut') {
    await typeLines([CONFIG.brunch.ambitious], block);
  }
  showChoices(block, {
    kind: 'photo',
    header: hdr('brunch', false),
    back: 'step',
    items: openOn(CONFIG.brunch.venues, day.short),
    render: (v) => venueCardHTML(v, 'brunch'),
    caption: (v) => v.desc,
    onPick: async (v) => {
      await react(block);
      lockBrunch(day, v, editing);
    },
  });
}

async function lockBrunch(day, venue, editing) {
  const block = newBlock();
  await typeLines([fmt(CONFIG.brunch.lockLine, {
    day: day.id, venue: venue.name.toLowerCase(),
  })], block);
  state.brunch = { day, venue };
  boom({ particleCount: 45, spread: 70, startVelocity: 28, origin: { y: 0.6 } });
  await sleep(REDUCED ? 350 : 1000);
  if (editing) showDraft();
  else missYouBeat();
}

/* the self-correcting beat: types, holds, visibly backspaces, recovers */
async function missYouBeat() {
  const block = newBlock();
  if (REDUCED) {
    await typeLines([CONFIG.brunch.lockIn], block);
    await sleep(400);
    showDraft();
    return;
  }
  await sleep(700);
  const div = await typeLines([CONFIG.brunch.missYou], block);
  await sleep(1000);
  await eraseLine(div);
  await sleep(500);
  await typeLines([CONFIG.brunch.lockIn], block);
  await sleep(900);
  showDraft();
}

/* ================================================================
   scene 5 — draft review
   ================================================================ */

function nightSummary(i) {
  const s = state.nights[i];
  if (s.mode === 'nightIn') {
    return {
      what: 'night in',
      sub: `${s.meal.name} + ${s.genre.name} + 🍦`,
      time: s.time.display, emoji: '🏠', img: s.meal.img, gradKey: 'nightIn',
    };
  }
  if (s.mode === 'plan') {
    return {
      what: CONFIG.planMode.summary.what,
      sub: CONFIG.planMode.summary.sub,
      time: s.time.display, emoji: CONFIG.planMode.emoji, img: null, gradKey: 'nightIn',
    };
  }
  if (s.category.id === 'dancing') {
    return {
      what: `${s.rest.name.toLowerCase()} → ${danceLabel(s.dance)}`,
      sub: `dinner → dancing · ${s.rest.hood.toLowerCase()}`,
      time: s.time.display, emoji: s.rest.emoji, img: s.rest.img, gradKey: 'dinner',
    };
  }
  return {
    what: s.venue.name.toLowerCase(),
    sub: `${s.category.title.toLowerCase()} · ${s.venue.hood.toLowerCase()}`,
    time: s.time.display, emoji: s.venue.emoji, img: s.venue.img, gradKey: s.category.id,
  };
}

function brunchSummary() {
  const b = state.brunch;
  return {
    what: b.venue.name.toLowerCase(),
    sub: `brunch · ${b.venue.hood.toLowerCase()}`,
    time: CONFIG.brunch.display, emoji: b.venue.emoji, img: b.venue.img, gradKey: 'brunch',
  };
}

async function showDraft() {
  state.scene = 'draft';
  state.flow = null;
  await pageTurn();
  updateProgress();
  const block = newBlock();
  await typeLines([
    CONFIG.draft.header,
    { text: CONFIG.draft.subtitle, pre: 300 },
  ], block);
  renderDraftCard(block);
}

function renderDraftCard(block) {
  const d = document.createElement('div');
  d.className = 'draft';

  const addRow = (dayLabel, sum, brunchRow, onEdit) => {
    const row = document.createElement('div');
    row.className = 'draft-row' + (brunchRow ? ' brunch-row' : '');
    row.innerHTML =
      `<div class="draft-day">${dayLabel}</div>` +
      `<div class="draft-info">` +
      `<div class="draft-what">${esc(sum.what)}</div>` +
      `<div class="draft-sub">${esc(sum.sub)} · ${esc(sum.time)}</div></div>`;
    const btn = document.createElement('button');
    btn.className = 'edit-btn';
    btn.textContent = CONFIG.draft.editLabel;
    btn.addEventListener('click', onEdit);
    row.appendChild(btn);
    d.appendChild(row);
  };

  CONFIG.nights.forEach((n, i) => {
    addRow(`${n.dow} ${n.shortDate}`, nightSummary(i), false, () => startNight(i, true));
  });
  if (state.brunch) {
    addRow(`${state.brunch.day.dow} AM`, brunchSummary(), true, () => brunchScene(true));
  }

  const actions = document.createElement('div');
  actions.className = 'draft-actions';

  const runBack = document.createElement('button');
  runBack.className = 'term-btn';
  runBack.textContent = CONFIG.draft.runBackButton;
  runBack.addEventListener('click', () => runItBack(d, block));

  const lock = document.createElement('button');
  lock.className = 'term-btn btn-lock';
  lock.textContent = CONFIG.draft.lockButton;
  lock.addEventListener('click', finale);

  actions.appendChild(runBack);
  actions.appendChild(lock);
  d.appendChild(actions);
  block.appendChild(d);
  scrollToEl(d);
}

async function runItBack(draftCard, block) {
  draftCard.classList.add('locked');
  const confirmBlock = newBlock();
  await typeLines([CONFIG.draft.wipeConfirm], confirmBlock);
  showChoices(confirmBlock, {
    kind: 'chips',
    items: [{ id: 'y', label: 'y' }, { id: 'n', label: 'n' }],
    render: (o) => `<span class="card-big">${o.label}</span>`,
    onPick: async (o) => {
      if (o.id === 'y') {
        await typeLines([CONFIG.draft.wipeYes], confirmBlock);
        state.nights = [null, null, null];
        state.brunch = null;               // harlemTaps survives. obviously
        await sleep(REDUCED ? 200 : 800);
        startNight(0);
      } else {
        await typeLines([CONFIG.draft.wipeNo], confirmBlock);
        draftCard.classList.remove('locked');
      }
    },
  });
}

/* ================================================================
   scene 6 — finale (+ receive view)
   ================================================================ */

function addDays(yyyymmdd, n) {
  const d = new Date(
    +yyyymmdd.slice(0, 4), +yyyymmdd.slice(4, 6) - 1, +yyyymmdd.slice(6, 8) + n
  );
  return `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}`;
}

function calDates(date, startH, durH) {
  let endH = startH + durH;
  let endDate = date;
  if (endH >= 24) { endH -= 24; endDate = addDays(date, 1); }
  return `${date}T${p2(startH)}0000/${endDate}T${p2(endH)}0000`;
}

function calendarUrl(i) {
  const n = CONFIG.nights[i];
  const s = state.nights[i];
  const cal = CONFIG.calendar;
  let dur, title, details, location;

  if (s.mode === 'nightIn') {
    dur = cal.durations.nightIn;
    title = fmt(cal.titleIn, { Day: cap(n.label) });
    details = fmt(cal.detailsIn, { meal: s.meal.name, genre: s.genre.name });
    location = '';
  } else if (s.mode === 'plan') {
    dur = CONFIG.planMode.durH;
    title = fmt(CONFIG.planMode.calTitle, { Day: cap(n.label) });
    details = CONFIG.planMode.calDetails;
    location = '';
  } else if (s.category.id === 'dancing') {
    dur = cal.durations.dancing;
    title = fmt(cal.titleDance, { Day: cap(n.label), rest: s.rest.name, dance: s.dance.short || s.dance.name });
    details = s.dance.details
      ? fmt(s.dance.details, { rest: s.rest.name })
      : fmt(cal.detailsDance, { rest: s.rest.name, dance: s.dance.name });
    location = `${s.rest.name}, ${s.rest.hood}`;
  } else {
    dur = cal.durations[s.category.id];
    title = fmt(cal.titleOut, { Day: cap(n.label), venue: s.venue.name, emoji: s.category.calEmoji });
    details = cal.detailsOut;
    location = `${s.venue.name}, ${s.venue.hood}`;
  }

  return `${cal.base}&text=${encodeURIComponent(title)}` +
    `&dates=${calDates(n.date, s.time.hour, dur)}` +
    `&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
}

function brunchCalendarUrl() {
  const b = state.brunch;
  const br = CONFIG.brunch;
  const title = fmt(br.calTitle, { Day: cap(b.day.id), venue: b.venue.name });
  return `${CONFIG.calendar.base}&text=${encodeURIComponent(title)}` +
    `&dates=${calDates(b.day.date, br.hour, br.durH)}` +
    `&details=${encodeURIComponent(br.calDetails)}` +
    `&location=${encodeURIComponent(`${b.venue.name}, ${b.venue.hood}`)}`;
}

/* ---- send to nick: picks → url-safe base64 hash ---- */

const b64url = (s) => btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64url = (s) => atob(s.replace(/-/g, '+').replace(/_/g, '/'));

function encodePicks() {
  const idx = (arr, x) => arr.indexOf(x);
  const n = state.nights.map((s) => {
    const t = idx(CONFIG.times, s.time);
    if (s.mode === 'nightIn') {
      return { m: 'n', f: idx(CONFIG.nightIn.meals, s.meal), g: idx(CONFIG.nightIn.genres, s.genre), t };
    }
    if (s.mode === 'plan') {
      return { m: 'p', t };
    }
    if (s.category.id === 'rooftop') {
      return { m: 'r', v: idx(CONFIG.venues.rooftop, s.venue), t };
    }
    if (s.category.id === 'dancing') {
      return { m: 'd', r: s.region.id, v: idx(CONFIG.venues.dinner[s.region.id], s.rest), w: idx(CONFIG.venues.dance, s.dance), t };
    }
    return { m: 'b', r: s.region.id, v: idx(CONFIG.venues.bar[s.region.id], s.venue), t };
  });
  const payload = { v: 1, n };
  if (state.brunch) {
    payload.b = {
      d: state.brunch.day.id === 'saturday' ? 0 : 1,
      v: idx(CONFIG.brunch.venues, state.brunch.venue),
    };
  }
  return b64url(JSON.stringify(payload));
}

function decodePicks(encoded) {
  const data = JSON.parse(unb64url(encoded));
  if (data.v !== 1 || !Array.isArray(data.n) || data.n.length !== 3) throw new Error('bad');
  const need = (x) => { if (!x) throw new Error('bad'); return x; };
  const catById = (id) => need(CONFIG.categories.find((c) => c.id === id));
  const nights = data.n.map((o) => {
    const time = need(CONFIG.times[o.t]);
    if (o.m === 'n') {
      return { mode: 'nightIn', meal: need(CONFIG.nightIn.meals[o.f]), genre: need(CONFIG.nightIn.genres[o.g]), time };
    }
    if (o.m === 'p') {
      return { mode: 'plan', time };
    }
    if (o.m === 'r') {
      return { mode: 'goOut', category: catById('rooftop'), venue: need(CONFIG.venues.rooftop[o.v]), time };
    }
    const region = need(CONFIG.regions.find((r) => r.id === o.r && r.id !== 'harlem'));
    if (o.m === 'b') {
      return { mode: 'goOut', category: catById('bar'), region, venue: need(CONFIG.venues.bar[region.id][o.v]), time };
    }
    if (o.m === 'd') {
      return { mode: 'goOut', category: catById('dancing'), region, rest: need(CONFIG.venues.dinner[region.id][o.v]), dance: need(CONFIG.venues.dance[o.w]), time };
    }
    throw new Error('bad');
  });
  let brunch = null;
  if (data.b) {
    brunch = { day: need(CONFIG.brunch.days[data.b.d]), venue: need(CONFIG.brunch.venues[data.b.v]) };
  }
  return { nights, brunch };
}

async function sendToNick() {
  const url = location.origin + location.pathname + '#w=' + encodePicks();
  if (navigator.share) {
    try {
      await navigator.share({ text: CONFIG.share.text, url });
    } catch (e) { /* cancelled — do nothing */ }
    return;
  }
  try {
    await navigator.clipboard.writeText(url);
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = url;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  toast(CONFIG.share.toast);
}

let toastTimer = null;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

/* ---- the ticket ---- */

function buildTicket(receive = false) {
  const fin = CONFIG.finale;

  const rowHTML = (dayHTML, sum, plus = false) => {
    const [g0, g1] = CONFIG.gradients[sum.gradKey];
    const imgTag = sum.img ? `<img src="images/${esc(sum.img)}" alt="">` : '';
    return `<div class="ticket-row${plus ? ' t-plus' : ''}">` +
      `<div class="t-day">${dayHTML}</div>` +
      `<div class="t-thumb" style="background:linear-gradient(135deg,${g0},${g1})">` +
      `<span>${sum.emoji}</span>${imgTag}</div>` +
      `<div class="t-info"><div class="t-what">${esc(sum.what)}</div>` +
      `<div class="t-sub">${esc(sum.sub)}</div></div>` +
      `<div class="t-time">${esc(sum.time)}</div></div>`;
  };

  let rows = CONFIG.nights.map((n, i) =>
    rowHTML(`${n.dow}<br>${n.shortDate}`, nightSummary(i))).join('');
  if (state.brunch) {
    const b = brunchSummary();
    rows += rowHTML(`+ ${state.brunch.day.dow}<br>AM`, {
      what: b.what,
      sub: state.brunch.venue.desc.replace(/^\/\/\s*/, ''),
      time: b.time, emoji: b.emoji, img: b.img, gradKey: 'brunch',
    }, true);
  }

  let calBtns = CONFIG.nights.map((n, i) =>
    `<a class="cal-btn" href="${calendarUrl(i)}" target="_blank" rel="noopener">` +
    `${esc(fmt(fin.calButton, { day: n.label }))}</a>`
  ).join('');
  if (state.brunch) {
    calBtns += `<a class="cal-btn" href="${brunchCalendarUrl()}" target="_blank" rel="noopener">` +
      `${esc(fin.brunchCalButton)}</a>`;
  }
  if (!receive) {
    calBtns += `<button class="cal-btn send-btn" id="sendBtn">${esc(CONFIG.share.button)}</button>`;
  }

  const title = receive ? CONFIG.receive.ticketTitle : fin.ticketTitle;

  ticketArea.innerHTML =
    `<div class="ticket">` +
    `<div class="stub"><span>${esc(fin.stub)}</span></div>` +
    `<div class="ticket-main">` +
    `<div class="ticket-title">${esc(title)}</div>` +
    `<div class="ticket-dates">${esc(fin.ticketDates)}</div>` +
    `<div class="ticket-rows">${rows}</div>` +
    `<div class="ticket-comment">${esc(fin.ticketComment)}</div>` +
    `</div></div>` +
    `<div class="cal-btns">${calBtns}</div>` +
    `<div id="outro" class="outro"></div>`;
  wireImages(ticketArea);

  const sendBtn = $('#sendBtn');
  if (sendBtn) sendBtn.addEventListener('click', sendToNick);
}

async function finale() {
  const block = newBlock();
  await typeLines(CONFIG.finale.compile, block);
  state.scene = 'finale';
  await sleep(REDUCED ? 100 : 500);

  // draft → ticket: terminal scales down as the ticket scales up over it
  $('#terminal').classList.add('faded');
  buildTicket(false);
  ticketArea.hidden = false;
  requestAnimationFrame(() => ticketArea.classList.add('show'));
  boom({ particleCount: 70, spread: 80, startVelocity: 30, origin: { y: 0.6 } });

  await sleep(REDUCED ? 150 : 550);
  ticketArea.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
  await sleep(REDUCED ? 100 : 500);
  ticketConfetti();                        // the main event, ON the ticket
  await sleep(REDUCED ? 0 : 700);

  await typeLines(CONFIG.finale.outro, $('#outro'));
  await sleep(REDUCED ? 0 : 350);
  endConfetti();
}

/* ---- receive view: nick opens her link ---- */

async function receiveView() {
  state.scene = 'receive';
  updateProgress();
  const block = newBlock();
  await typeLines(CONFIG.receive.lines, block);
  await progressBar(block, CONFIG.receive.doneLine, true);
  showCountdown();
  await sleep(REDUCED ? 100 : 400);

  $('#terminal').classList.add('faded');
  buildTicket(true);
  ticketArea.hidden = false;
  requestAnimationFrame(() => ticketArea.classList.add('show'));

  await sleep(REDUCED ? 150 : 550);
  ticketArea.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
  await sleep(REDUCED ? 100 : 500);
  ticketConfetti();
  await sleep(REDUCED ? 0 : 500);
  await typeLines([CONFIG.receive.final], $('#outro'));
}

function tryReceive() {
  const m = (location.hash || '').match(/[#&]w=([A-Za-z0-9\-_]+)/);
  if (!m) return false;
  try {
    const { nights, brunch } = decodePicks(m[1]);
    state.nights = nights;
    state.brunch = brunch;
  } catch (e) {
    return false;                          // malformed → normal boot
  }
  receiveView();
  return true;
}

/* ================================================================
   go
   ================================================================ */

if (!tryReceive()) runBoot();
