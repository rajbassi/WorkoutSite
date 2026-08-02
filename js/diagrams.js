const common = {
  stroke: '#1a3a4a',
  accent: '#e85d04',
  soft: '#7eb8c9',
  fill: '#f4f8fa',
};

/**
 * Simple instructional SVG diagrams keyed by exercise diagram id.
 * @type {Record<string, string>}
 */
export const diagrams = {
  plank: `
    <svg viewBox="0 0 320 160" role="img" aria-label="Plank position diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="60" y1="105" x2="250" y2="105" stroke="${common.soft}" stroke-width="2" stroke-dasharray="4 4"/>
      <ellipse cx="70" cy="78" rx="14" ry="12" fill="${common.accent}"/>
      <rect x="84" y="68" width="110" height="22" rx="10" fill="${common.stroke}"/>
      <rect x="190" y="72" width="50" height="16" rx="8" fill="${common.stroke}"/>
      <circle cx="90" cy="110" r="8" fill="${common.stroke}"/>
      <circle cx="235" cy="110" r="8" fill="${common.stroke}"/>
      <text x="160" y="40" text-anchor="middle" fill="${common.stroke}" font-size="12" font-family="Sora,sans-serif">Straight line head to heels</text>
    </svg>`,

  'dead-bug': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Dead bug diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <rect x="90" y="78" width="140" height="24" rx="12" fill="${common.stroke}"/>
      <ellipse cx="80" cy="78" rx="16" ry="14" fill="${common.accent}"/>
      <line x1="100" y1="70" x2="60" y2="40" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <line x1="210" y1="100" x2="250" y2="130" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <line x1="100" y1="100" x2="70" y2="130" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <line x1="210" y1="70" x2="250" y2="40" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <text x="160" y="40" text-anchor="middle" fill="${common.stroke}" font-size="12" font-family="Sora,sans-serif">Opposite arm + leg extend</text>
    </svg>`,

  'cable-crunch': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Cable crunch diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="230" y1="30" x2="230" y2="70" stroke="${common.soft}" stroke-width="4"/>
      <path d="M230 70 Q200 90 180 110" fill="none" stroke="${common.accent}" stroke-width="3"/>
      <ellipse cx="150" cy="95" rx="14" ry="12" fill="${common.accent}"/>
      <path d="M160 100 Q175 120 170 135" fill="none" stroke="${common.stroke}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="145" cy="138" r="10" fill="${common.stroke}"/>
      <circle cx="175" cy="138" r="10" fill="${common.stroke}"/>
      <text x="110" y="45" text-anchor="middle" fill="${common.stroke}" font-size="12" font-family="Sora,sans-serif">Curl ribs to pelvis</text>
    </svg>`,

  'overhead-press': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Overhead press diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="110" y1="36" x2="210" y2="36" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <line x1="130" y1="36" x2="130" y2="70" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <line x1="190" y1="36" x2="190" y2="70" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <rect x="140" y="70" width="40" height="50" rx="12" fill="${common.stroke}"/>
      <ellipse cx="160" cy="62" rx="14" ry="12" fill="${common.accent}"/>
      <line x1="145" y1="120" x2="145" y2="140" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <line x1="175" y1="120" x2="175" y2="140" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <text x="160" y="155" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Press straight overhead</text>
    </svg>`,

  'lateral-raise': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Lateral raise diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="160" cy="55" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="66" width="24" height="45" rx="10" fill="${common.stroke}"/>
      <line x1="148" y1="80" x2="90" y2="70" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <line x1="172" y1="80" x2="230" y2="70" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="85" cy="68" r="7" fill="${common.stroke}"/>
      <circle cx="235" cy="68" r="7" fill="${common.stroke}"/>
      <line x1="152" y1="110" x2="152" y2="138" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="110" x2="168" y2="138" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <text x="160" y="40" text-anchor="middle" fill="${common.stroke}" font-size="12" font-family="Sora,sans-serif">Arms to shoulder height</text>
    </svg>`,

  'face-pull': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Face pull diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="40" y1="55" x2="100" y2="55" stroke="${common.soft}" stroke-width="4"/>
      <path d="M100 55 L140 70 L160 60 L180 70 L220 55" fill="none" stroke="${common.accent}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="200" cy="85" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="190" y="96" width="28" height="30" rx="10" fill="${common.stroke}"/>
      <text x="160" y="140" text-anchor="middle" fill="${common.stroke}" font-size="12" font-family="Sora,sans-serif">Pull toward face, rotate out</text>
    </svg>`,

  'back-squat': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Back squat diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="120" y1="48" x2="200" y2="48" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="160" cy="58" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="68" width="24" height="28" rx="8" fill="${common.stroke}"/>
      <path d="M148 95 Q130 115 125 138" fill="none" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <path d="M172 95 Q190 115 195 138" fill="none" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <text x="160" y="40" text-anchor="middle" fill="${common.stroke}" font-size="12" font-family="Sora,sans-serif">Hips back, chest up</text>
    </svg>`,

  'romanian-deadlift': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Romanian deadlift diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="150" cy="55" rx="12" ry="11" fill="${common.accent}"/>
      <path d="M150 65 L175 95" stroke="${common.stroke}" stroke-width="12" stroke-linecap="round"/>
      <path d="M175 95 L170 135" stroke="${common.stroke}" stroke-width="10" stroke-linecap="round"/>
      <line x1="155" y1="100" x2="210" y2="105" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <text x="100" y="130" fill="${common.stroke}" font-size="12" font-family="Sora,sans-serif">Hinge, soft knees</text>
    </svg>`,

  'walking-lunge': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Walking lunge diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="150" cy="48" rx="11" ry="10" fill="${common.accent}"/>
      <rect x="140" y="58" width="22" height="30" rx="8" fill="${common.stroke}"/>
      <path d="M145 88 L120 130" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <path d="M158 88 L195 100 L185 130" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round" fill="none"/>
      <circle cx="115" cy="55" r="6" fill="${common.soft}"/>
      <circle cx="185" cy="55" r="6" fill="${common.soft}"/>
      <text x="160" y="150" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">90° front knee</text>
    </svg>`,

  'bench-press': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Bench press diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <rect x="70" y="95" width="180" height="14" rx="4" fill="${common.soft}"/>
      <ellipse cx="120" cy="78" rx="14" ry="11" fill="${common.accent}"/>
      <rect x="130" y="70" width="90" height="22" rx="10" fill="${common.stroke}"/>
      <line x1="90" y1="55" x2="230" y2="55" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <line x1="130" y1="55" x2="140" y2="75" stroke="${common.stroke}" stroke-width="6" stroke-linecap="round"/>
      <line x1="210" y1="55" x2="200" y2="75" stroke="${common.stroke}" stroke-width="6" stroke-linecap="round"/>
      <text x="160" y="130" text-anchor="middle" fill="${common.stroke}" font-size="12" font-family="Sora,sans-serif">Bar to mid-chest</text>
    </svg>`,

  'push-up': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Push-up diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="70" cy="70" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="82" y="64" width="120" height="18" rx="9" fill="${common.stroke}"/>
      <rect x="198" y="68" width="40" height="12" rx="6" fill="${common.stroke}"/>
      <line x1="95" y1="82" x2="95" y2="110" stroke="${common.accent}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="240" cy="110" r="8" fill="${common.stroke}"/>
      <text x="160" y="40" text-anchor="middle" fill="${common.stroke}" font-size="12" font-family="Sora,sans-serif">Body stays rigid</text>
    </svg>`,

  'dumbbell-fly': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Dumbbell fly diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <rect x="80" y="95" width="160" height="12" rx="4" fill="${common.soft}"/>
      <ellipse cx="140" cy="78" rx="12" ry="10" fill="${common.accent}"/>
      <rect x="150" y="72" width="50" height="16" rx="8" fill="${common.stroke}"/>
      <path d="M100 60 Q130 50 155 72" fill="none" stroke="${common.accent}" stroke-width="7" stroke-linecap="round"/>
      <path d="M220 60 Q190 50 195 72" fill="none" stroke="${common.accent}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="95" cy="58" r="7" fill="${common.stroke}"/>
      <circle cx="225" cy="58" r="7" fill="${common.stroke}"/>
      <text x="160" y="130" text-anchor="middle" fill="${common.stroke}" font-size="12" font-family="Sora,sans-serif">Wide arc, soft elbows</text>
    </svg>`,

  'barbell-curl': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Barbell curl diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="160" cy="45" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="56" width="24" height="40" rx="10" fill="${common.stroke}"/>
      <path d="M148 75 Q120 70 115 55" fill="none" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <path d="M172 75 Q200 70 205 55" fill="none" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <line x1="100" y1="50" x2="220" y2="50" stroke="${common.accent}" stroke-width="7" stroke-linecap="round"/>
      <line x1="152" y1="96" x2="152" y2="130" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="96" x2="168" y2="130" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <text x="160" y="150" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Elbows stay pinned</text>
    </svg>`,

  'tricep-pushdown': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Tricep pushdown diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="160" y1="28" x2="160" y2="55" stroke="${common.soft}" stroke-width="4"/>
      <ellipse cx="160" cy="70" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="80" width="24" height="28" rx="8" fill="${common.stroke}"/>
      <path d="M148 90 L130 120" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <path d="M172 90 L190 120" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <line x1="125" y1="125" x2="195" y2="125" stroke="${common.accent}" stroke-width="6" stroke-linecap="round"/>
      <text x="160" y="148" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Extend elbows fully</text>
    </svg>`,

  'hammer-curl': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Hammer curl diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="160" cy="48" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="58" width="24" height="38" rx="10" fill="${common.stroke}"/>
      <path d="M148 78 L120 55" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <path d="M172 90 L200 120" stroke="${common.soft}" stroke-width="8" stroke-linecap="round"/>
      <rect x="110" y="42" width="10" height="22" rx="3" fill="${common.accent}"/>
      <rect x="195" y="112" width="10" height="22" rx="3" fill="${common.soft}"/>
      <line x1="152" y1="96" x2="152" y2="130" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="96" x2="168" y2="130" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <text x="160" y="150" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Neutral grip curl</text>
    </svg>`,

  'pull-up': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Pull-up diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="80" y1="40" x2="240" y2="40" stroke="${common.soft}" stroke-width="6"/>
      <line x1="120" y1="40" x2="130" y2="70" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <line x1="200" y1="40" x2="190" y2="70" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="160" cy="78" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="88" width="24" height="30" rx="8" fill="${common.stroke}"/>
      <line x1="152" y1="118" x2="148" y2="140" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="118" x2="172" y2="140" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <text x="160" y="155" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Chin over bar</text>
    </svg>`,

  'barbell-row': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Barbell row diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="140" cy="55" rx="12" ry="11" fill="${common.accent}"/>
      <path d="M145 65 L185 95" stroke="${common.stroke}" stroke-width="12" stroke-linecap="round"/>
      <path d="M185 95 L180 135" stroke="${common.stroke}" stroke-width="9" stroke-linecap="round"/>
      <line x1="120" y1="85" x2="200" y2="100" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <text x="100" y="130" fill="${common.stroke}" font-size="12" font-family="Sora,sans-serif">Pull to lower ribs</text>
    </svg>`,

  'lat-pulldown': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Lat pulldown diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="90" y1="35" x2="230" y2="35" stroke="${common.soft}" stroke-width="5"/>
      <path d="M110 35 L130 75" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <path d="M210 35 L190 75" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="160" cy="85" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="145" y="96" width="30" height="28" rx="8" fill="${common.stroke}"/>
      <rect x="120" y="125" width="80" height="10" rx="3" fill="${common.soft}"/>
      <text x="160" y="55" text-anchor="middle" fill="${common.stroke}" font-size="12" font-family="Sora,sans-serif">Bar to upper chest</text>
    </svg>`,

  'russian-twist': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Russian twist diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="160" cy="58" rx="12" ry="11" fill="${common.accent}"/>
      <path d="M145 70 Q160 95 175 70" fill="none" stroke="${common.stroke}" stroke-width="12" stroke-linecap="round"/>
      <path d="M150 95 L135 130" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <path d="M170 95 L185 130" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="120" cy="85" r="8" fill="${common.accent}"/>
      <path d="M145 80 Q130 85 120 85" fill="none" stroke="${common.soft}" stroke-width="4"/>
      <text x="160" y="150" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Rotate through the ribs</text>
    </svg>`,

  'hanging-leg-raise': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Hanging leg raise diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="100" y1="35" x2="220" y2="35" stroke="${common.soft}" stroke-width="6"/>
      <line x1="140" y1="35" x2="145" y2="70" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <line x1="180" y1="35" x2="175" y2="70" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="160" cy="78" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="88" width="24" height="22" rx="8" fill="${common.stroke}"/>
      <path d="M152 108 Q140 120 155 128" fill="none" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <path d="M168 108 Q180 120 165 128" fill="none" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <text x="160" y="150" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Lift legs without swing</text>
    </svg>`,

  'front-raise': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Front raise diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="160" cy="50" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="60" width="24" height="40" rx="10" fill="${common.stroke}"/>
      <line x1="160" y1="75" x2="160" y2="45" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="160" cy="38" r="7" fill="${common.stroke}"/>
      <line x1="152" y1="100" x2="152" y2="135" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="100" x2="168" y2="135" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <text x="220" y="70" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Raise to shoulder height</text>
    </svg>`,

  'arnold-press': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Arnold press diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="160" cy="58" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="68" width="24" height="35" rx="10" fill="${common.stroke}"/>
      <circle cx="120" cy="55" r="8" fill="${common.soft}"/>
      <circle cx="200" cy="40" r="8" fill="${common.accent}"/>
      <path d="M135 70 Q120 65 120 55" fill="none" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <path d="M185 70 Q200 55 200 40" fill="none" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <line x1="152" y1="103" x2="152" y2="135" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="103" x2="168" y2="135" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <text x="160" y="150" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Rotate while pressing up</text>
    </svg>`,

  'leg-press': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Leg press diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <rect x="70" y="55" width="90" height="55" rx="10" fill="${common.soft}"/>
      <ellipse cx="100" cy="70" rx="12" ry="11" fill="${common.accent}"/>
      <path d="M115 80 L160 70" stroke="${common.stroke}" stroke-width="10" stroke-linecap="round"/>
      <path d="M115 95 L160 100" stroke="${common.stroke}" stroke-width="10" stroke-linecap="round"/>
      <rect x="160" y="55" width="70" height="55" rx="8" fill="${common.stroke}"/>
      <text x="160" y="140" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Back flat on the pad</text>
    </svg>`,

  'bulgarian-split-squat': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Bulgarian split squat diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <rect x="210" y="85" width="50" height="30" rx="4" fill="${common.soft}"/>
      <ellipse cx="140" cy="48" rx="11" ry="10" fill="${common.accent}"/>
      <rect x="130" y="58" width="22" height="28" rx="8" fill="${common.stroke}"/>
      <path d="M135 86 L115 130" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <path d="M148 86 L200 100" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="110" cy="55" r="6" fill="${common.soft}"/>
      <circle cx="165" cy="55" r="6" fill="${common.soft}"/>
      <text x="100" y="145" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Front leg does the work</text>
    </svg>`,

  'incline-dumbbell-press': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Incline dumbbell press diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <path d="M80 120 L140 70 L230 70" fill="none" stroke="${common.soft}" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="145" cy="65" rx="12" ry="10" fill="${common.accent}"/>
      <rect x="155" y="70" width="40" height="16" rx="8" fill="${common.stroke}"/>
      <circle cx="120" cy="50" r="7" fill="${common.accent}"/>
      <circle cx="210" cy="50" r="7" fill="${common.accent}"/>
      <path d="M155 75 L120 50" stroke="${common.stroke}" stroke-width="6" stroke-linecap="round"/>
      <path d="M190 75 L210 50" stroke="${common.stroke}" stroke-width="6" stroke-linecap="round"/>
      <text x="160" y="145" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Press on an incline</text>
    </svg>`,

  'cable-crossover': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Cable crossover diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="50" y1="35" x2="50" y2="70" stroke="${common.soft}" stroke-width="4"/>
      <line x1="270" y1="35" x2="270" y2="70" stroke="${common.soft}" stroke-width="4"/>
      <path d="M50 70 Q160 120 270 70" fill="none" stroke="${common.accent}" stroke-width="4"/>
      <ellipse cx="160" cy="75" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="86" width="24" height="28" rx="8" fill="${common.stroke}"/>
      <text x="160" y="145" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Hands meet in front</text>
    </svg>`,

  'skull-crusher': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Skull crusher diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <rect x="70" y="95" width="180" height="12" rx="4" fill="${common.soft}"/>
      <ellipse cx="120" cy="78" rx="12" ry="10" fill="${common.accent}"/>
      <rect x="130" y="72" width="70" height="16" rx="8" fill="${common.stroke}"/>
      <path d="M160 72 L160 45" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <path d="M160 45 L130 40" stroke="${common.accent}" stroke-width="7" stroke-linecap="round"/>
      <text x="210" y="50" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Bend elbows only</text>
    </svg>`,

  'preacher-curl': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Preacher curl diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <path d="M90 120 L150 70 L230 70" fill="none" stroke="${common.soft}" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="160" cy="55" rx="12" ry="11" fill="${common.accent}"/>
      <path d="M150 70 L130 95" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <path d="M170 70 L190 95" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <line x1="115" y1="100" x2="205" y2="100" stroke="${common.accent}" stroke-width="7" stroke-linecap="round"/>
      <text x="160" y="140" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Arms stay on the pad</text>
    </svg>`,

  'seated-cable-row': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Seated cable row diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <rect x="50" y="100" width="80" height="12" rx="4" fill="${common.soft}"/>
      <ellipse cx="180" cy="70" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="168" y="80" width="24" height="28" rx="8" fill="${common.stroke}"/>
      <line x1="60" y1="75" x2="150" y2="85" stroke="${common.soft}" stroke-width="3"/>
      <line x1="150" y1="85" x2="175" y2="88" stroke="${common.accent}" stroke-width="7" stroke-linecap="round"/>
      <text x="200" y="120" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Pull to the stomach</text>
    </svg>`,

  'dumbbell-row': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Dumbbell row diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <rect x="170" y="70" width="80" height="40" rx="6" fill="${common.soft}"/>
      <ellipse cx="150" cy="55" rx="12" ry="11" fill="${common.accent}"/>
      <path d="M155 65 L195 85" stroke="${common.stroke}" stroke-width="12" stroke-linecap="round"/>
      <path d="M145 75 L110 55" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="105" cy="50" r="8" fill="${common.accent}"/>
      <text x="100" y="120" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Row to the hip</text>
    </svg>`,

  'side-plank': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Side plank diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="80" cy="95" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="90" y="85" width="120" height="18" rx="9" fill="${common.stroke}"/>
      <rect x="205" y="88" width="40" height="12" rx="6" fill="${common.stroke}"/>
      <circle cx="85" cy="120" r="8" fill="${common.stroke}"/>
      <circle cx="245" cy="120" r="8" fill="${common.stroke}"/>
      <text x="160" y="50" text-anchor="middle" fill="${common.stroke}" font-size="12" font-family="Sora,sans-serif">Hips stacked, body long</text>
    </svg>`,

  'bird-dog': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Bird dog diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="150" cy="70" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="130" y="78" width="55" height="18" rx="8" fill="${common.stroke}"/>
      <line x1="130" y1="85" x2="70" y2="55" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <line x1="185" y1="90" x2="250" y2="115" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="145" cy="115" r="8" fill="${common.stroke}"/>
      <text x="160" y="40" text-anchor="middle" fill="${common.stroke}" font-size="12" font-family="Sora,sans-serif">Opposite arm + leg</text>
    </svg>`,

  'ab-wheel-rollout': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Ab wheel rollout diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <circle cx="90" cy="110" r="14" fill="none" stroke="${common.accent}" stroke-width="6"/>
      <line x1="90" y1="110" x2="160" y2="70" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="175" cy="65" rx="12" ry="11" fill="${common.accent}"/>
      <path d="M180 75 L200 120" stroke="${common.stroke}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="205" cy="128" r="8" fill="${common.stroke}"/>
      <text x="200" y="45" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Roll out, stay braced</text>
    </svg>`,

  'bicycle-crunch': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Bicycle crunch diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="120" cy="70" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="130" y="75" width="70" height="16" rx="8" fill="${common.stroke}"/>
      <path d="M145 70 L170 50" stroke="${common.accent}" stroke-width="7" stroke-linecap="round"/>
      <path d="M180 90 L210 60" stroke="${common.accent}" stroke-width="7" stroke-linecap="round"/>
      <path d="M190 90 L230 120" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <text x="160" y="140" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Elbow to opposite knee</text>
    </svg>`,

  'pallof-press': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Pallof press diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="40" y1="70" x2="120" y2="70" stroke="${common.soft}" stroke-width="4"/>
      <ellipse cx="180" cy="55" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="168" y="65" width="24" height="35" rx="10" fill="${common.stroke}"/>
      <line x1="120" y1="70" x2="200" y2="70" stroke="${common.accent}" stroke-width="7" stroke-linecap="round"/>
      <line x1="172" y1="100" x2="172" y2="130" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <line x1="188" y1="100" x2="188" y2="130" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <text x="200" y="120" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Press out, resist twist</text>
    </svg>`,

  'rear-delt-fly': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Rear delt fly diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="160" cy="55" rx="12" ry="11" fill="${common.accent}"/>
      <path d="M160 65 L175 100" stroke="${common.stroke}" stroke-width="12" stroke-linecap="round"/>
      <line x1="150" y1="80" x2="90" y2="70" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <line x1="175" y1="85" x2="240" y2="75" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="85" cy="68" r="7" fill="${common.stroke}"/>
      <circle cx="245" cy="73" r="7" fill="${common.stroke}"/>
      <text x="100" y="130" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Open arms while hinged</text>
    </svg>`,

  'upright-row': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Upright row diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="160" cy="48" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="58" width="24" height="38" rx="10" fill="${common.stroke}"/>
      <path d="M148 70 L130 55" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <path d="M172 70 L190 55" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <line x1="120" y1="50" x2="200" y2="50" stroke="${common.accent}" stroke-width="7" stroke-linecap="round"/>
      <line x1="152" y1="96" x2="152" y2="130" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="96" x2="168" y2="130" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <text x="210" y="90" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Elbows lead up</text>
    </svg>`,

  'dumbbell-shrug': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Dumbbell shrug diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="160" cy="55" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="65" width="24" height="40" rx="10" fill="${common.stroke}"/>
      <path d="M140 70 L120 95" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <path d="M180 70 L200 95" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="115" cy="100" r="8" fill="${common.soft}"/>
      <circle cx="205" cy="100" r="8" fill="${common.soft}"/>
      <line x1="152" y1="105" x2="152" y2="135" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="105" x2="168" y2="135" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <text x="160" y="40" text-anchor="middle" fill="${common.stroke}" font-size="12" font-family="Sora,sans-serif">Shoulders straight up</text>
    </svg>`,

  'landmine-press': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Landmine press diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="140" cy="70" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="128" y="80" width="24" height="30" rx="8" fill="${common.stroke}"/>
      <line x1="150" y1="70" x2="230" y2="40" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="235" cy="38" r="6" fill="${common.stroke}"/>
      <line x1="132" y1="110" x2="125" y2="135" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <line x1="148" y1="110" x2="160" y2="135" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <text x="100" y="50" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Press up and out</text>
    </svg>`,

  'cable-lateral-raise': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Cable lateral raise diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="50" y1="120" x2="50" y2="70" stroke="${common.soft}" stroke-width="4"/>
      <ellipse cx="160" cy="55" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="65" width="24" height="40" rx="10" fill="${common.stroke}"/>
      <path d="M50 70 Q100 90 148 80" fill="none" stroke="${common.accent}" stroke-width="4"/>
      <line x1="172" y1="80" x2="230" y2="65" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="235" cy="63" r="7" fill="${common.stroke}"/>
      <text x="180" y="120" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Constant cable tension</text>
    </svg>`,

  'leg-curl': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Leg curl diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <rect x="70" y="70" width="140" height="20" rx="8" fill="${common.soft}"/>
      <ellipse cx="90" cy="65" rx="12" ry="10" fill="${common.accent}"/>
      <rect x="100" y="60" width="80" height="16" rx="8" fill="${common.stroke}"/>
      <path d="M180 75 Q220 70 230 100" fill="none" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <text x="160" y="130" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Curl heels to glutes</text>
    </svg>`,

  'leg-extension': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Leg extension diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <rect x="90" y="55" width="70" height="40" rx="10" fill="${common.soft}"/>
      <ellipse cx="115" cy="50" rx="12" ry="11" fill="${common.accent}"/>
      <path d="M140 85 L200 70" stroke="${common.accent}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="210" cy="68" r="8" fill="${common.stroke}"/>
      <text x="180" y="120" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Extend the knees</text>
    </svg>`,

  'hip-thrust': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Hip thrust diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <rect x="60" y="70" width="50" height="35" rx="6" fill="${common.soft}"/>
      <ellipse cx="120" cy="65" rx="12" ry="10" fill="${common.accent}"/>
      <rect x="130" y="70" width="70" height="16" rx="8" fill="${common.stroke}"/>
      <line x1="150" y1="65" x2="210" y2="65" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <path d="M195 85 L215 120" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <text x="160" y="140" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Drive hips to bridge</text>
    </svg>`,

  'standing-calf-raise': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Calf raise diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="160" cy="45" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="55" width="24" height="40" rx="10" fill="${common.stroke}"/>
      <line x1="152" y1="95" x2="152" y2="120" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <line x1="168" y1="95" x2="168" y2="120" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <rect x="130" y="120" width="60" height="8" rx="2" fill="${common.soft}"/>
      <text x="200" y="90" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Rise onto toes</text>
    </svg>`,

  'goblet-squat': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Goblet squat diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="160" cy="50" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="60" width="24" height="28" rx="8" fill="${common.stroke}"/>
      <rect x="152" y="68" width="16" height="20" rx="4" fill="${common.accent}"/>
      <path d="M148 88 Q130 110 125 130" fill="none" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <path d="M172 88 Q190 110 195 130" fill="none" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <text x="160" y="150" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Weight at the chest</text>
    </svg>`,

  'decline-bench-press': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Decline bench press diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <path d="M70 70 L230 110" stroke="${common.soft}" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="120" cy="70" rx="12" ry="10" fill="${common.accent}"/>
      <rect x="130" y="72" width="60" height="14" rx="7" fill="${common.stroke}"/>
      <line x1="100" y1="55" x2="220" y2="75" stroke="${common.accent}" stroke-width="7" stroke-linecap="round"/>
      <text x="160" y="140" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Bar to lower chest</text>
    </svg>`,

  'chest-dip': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Chest dip diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="110" y1="40" x2="110" y2="90" stroke="${common.soft}" stroke-width="6"/>
      <line x1="210" y1="40" x2="210" y2="90" stroke="${common.soft}" stroke-width="6"/>
      <ellipse cx="160" cy="70" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="80" width="24" height="28" rx="8" fill="${common.stroke}"/>
      <path d="M148 85 L120 70" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <path d="M172 85 L200 70" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <text x="160" y="140" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Lean forward slightly</text>
    </svg>`,

  'pec-deck': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Pec deck diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="160" cy="60" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="70" width="24" height="35" rx="10" fill="${common.stroke}"/>
      <path d="M100 50 Q160 90 220 50" fill="none" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <text x="160" y="130" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Hug the pads together</text>
    </svg>`,

  'floor-press': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Floor press diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="50" y1="110" x2="270" y2="110" stroke="${common.soft}" stroke-width="4"/>
      <ellipse cx="120" cy="85" rx="12" ry="10" fill="${common.accent}"/>
      <rect x="130" y="80" width="70" height="16" rx="8" fill="${common.stroke}"/>
      <circle cx="100" cy="70" r="8" fill="${common.accent}"/>
      <circle cx="220" cy="70" r="8" fill="${common.accent}"/>
      <path d="M135 85 L100 70" stroke="${common.stroke}" stroke-width="6" stroke-linecap="round"/>
      <path d="M195 85 L220 70" stroke="${common.stroke}" stroke-width="6" stroke-linecap="round"/>
      <text x="160" y="50" text-anchor="middle" fill="${common.stroke}" font-size="12" font-family="Sora,sans-serif">Pause on the floor</text>
    </svg>`,

  'incline-push-up': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Incline push-up diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <rect x="60" y="85" width="70" height="25" rx="4" fill="${common.soft}"/>
      <ellipse cx="90" cy="70" rx="11" ry="10" fill="${common.accent}"/>
      <rect x="100" y="68" width="100" height="14" rx="7" fill="${common.stroke}"/>
      <rect x="195" y="72" width="35" height="10" rx="5" fill="${common.stroke}"/>
      <circle cx="235" cy="110" r="8" fill="${common.stroke}"/>
      <text x="180" y="50" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Hands elevated</text>
    </svg>`,

  'concentration-curl': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Concentration curl diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <rect x="170" y="85" width="70" height="25" rx="4" fill="${common.soft}"/>
      <ellipse cx="160" cy="70" rx="12" ry="11" fill="${common.accent}"/>
      <path d="M155 80 L140 110" stroke="${common.stroke}" stroke-width="10" stroke-linecap="round"/>
      <path d="M150 100 L120 80" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="115" cy="75" r="8" fill="${common.stroke}"/>
      <text x="90" y="50" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Elbow on the thigh</text>
    </svg>`,

  'overhead-tricep-extension': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Overhead tricep extension diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="160" cy="55" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="65" width="24" height="35" rx="10" fill="${common.stroke}"/>
      <path d="M160 50 L160 30" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <path d="M160 30 Q145 45 150 60" fill="none" stroke="${common.accent}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="148" cy="65" r="7" fill="${common.soft}"/>
      <line x1="152" y1="100" x2="152" y2="130" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <line x1="168" y1="100" x2="168" y2="130" stroke="${common.stroke}" stroke-width="7" stroke-linecap="round"/>
      <text x="200" y="90" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Lower behind head</text>
    </svg>`,

  'close-grip-bench': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Close-grip bench diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <rect x="70" y="95" width="180" height="12" rx="4" fill="${common.soft}"/>
      <ellipse cx="130" cy="78" rx="12" ry="10" fill="${common.accent}"/>
      <rect x="140" y="72" width="60" height="16" rx="8" fill="${common.stroke}"/>
      <line x1="120" y1="55" x2="200" y2="55" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <text x="160" y="130" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Narrow grip, elbows in</text>
    </svg>`,

  'cable-curl': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Cable curl diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="80" y1="130" x2="80" y2="90" stroke="${common.soft}" stroke-width="4"/>
      <ellipse cx="160" cy="50" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="60" width="24" height="38" rx="10" fill="${common.stroke}"/>
      <path d="M80 90 Q120 100 148 80" fill="none" stroke="${common.accent}" stroke-width="4"/>
      <path d="M148 75 L130 55" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <path d="M172 75 L190 55" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <line x1="120" y1="50" x2="200" y2="50" stroke="${common.accent}" stroke-width="6" stroke-linecap="round"/>
      <text x="200" y="100" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Constant tension curl</text>
    </svg>`,

  'tricep-kickback': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Tricep kickback diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="140" cy="60" rx="12" ry="11" fill="${common.accent}"/>
      <path d="M145 70 L185 100" stroke="${common.stroke}" stroke-width="12" stroke-linecap="round"/>
      <path d="M150 85 L220 70" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="225" cy="68" r="7" fill="${common.stroke}"/>
      <text x="90" y="120" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Extend arm behind</text>
    </svg>`,

  'chin-up': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Chin-up diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="90" y1="40" x2="230" y2="40" stroke="${common.soft}" stroke-width="6"/>
      <line x1="130" y1="40" x2="140" y2="70" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <line x1="190" y1="40" x2="180" y2="70" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="160" cy="78" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="88" width="24" height="28" rx="8" fill="${common.stroke}"/>
      <text x="160" y="140" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Underhand grip pull</text>
    </svg>`,

  't-bar-row': `
    <svg viewBox="0 0 320 160" role="img" aria-label="T-bar row diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="150" cy="55" rx="12" ry="11" fill="${common.accent}"/>
      <path d="M155 65 L185 100" stroke="${common.stroke}" stroke-width="12" stroke-linecap="round"/>
      <line x1="100" y1="120" x2="200" y2="80" stroke="${common.soft}" stroke-width="5"/>
      <line x1="160" y1="90" x2="175" y2="70" stroke="${common.accent}" stroke-width="8" stroke-linecap="round"/>
      <text x="90" y="50" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Row toward chest</text>
    </svg>`,

  'straight-arm-pulldown': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Straight-arm pulldown diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="160" y1="30" x2="160" y2="50" stroke="${common.soft}" stroke-width="4"/>
      <ellipse cx="160" cy="70" rx="12" ry="11" fill="${common.accent}"/>
      <rect x="148" y="80" width="24" height="28" rx="8" fill="${common.stroke}"/>
      <path d="M120 50 Q160 90 200 110" fill="none" stroke="${common.accent}" stroke-width="6" stroke-linecap="round"/>
      <text x="200" y="70" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Arc down to thighs</text>
    </svg>`,

  'back-extension': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Back extension diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <rect x="120" y="85" width="80" height="14" rx="4" fill="${common.soft}"/>
      <ellipse cx="110" cy="60" rx="12" ry="11" fill="${common.accent}"/>
      <path d="M120 70 L170 90" stroke="${common.stroke}" stroke-width="12" stroke-linecap="round"/>
      <path d="M170 95 L210 120" stroke="${common.stroke}" stroke-width="8" stroke-linecap="round"/>
      <text x="200" y="55" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Extend to a straight line</text>
    </svg>`,

  'inverted-row': `
    <svg viewBox="0 0 320 160" role="img" aria-label="Inverted row diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <line x1="70" y1="50" x2="250" y2="50" stroke="${common.soft}" stroke-width="6"/>
      <ellipse cx="120" cy="75" rx="12" ry="10" fill="${common.accent}"/>
      <rect x="130" y="72" width="90" height="14" rx="7" fill="${common.stroke}"/>
      <line x1="140" y1="50" x2="145" y2="72" stroke="${common.stroke}" stroke-width="6" stroke-linecap="round"/>
      <line x1="200" y1="50" x2="195" y2="72" stroke="${common.stroke}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="230" cy="110" r="8" fill="${common.stroke}"/>
      <text x="160" y="140" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Pull chest to the bar</text>
    </svg>`,
};

function titleFromId(id) {
  return id
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function makeDiagram(id) {
  const title = titleFromId(id);
  return `
    <svg viewBox="0 0 320 160" role="img" aria-label="${title} diagram">
      <rect x="20" y="20" width="280" height="120" rx="12" fill="${common.fill}"/>
      <ellipse cx="160" cy="70" rx="14" ry="12" fill="${common.accent}"/>
      <rect x="145" y="82" width="30" height="36" rx="12" fill="${common.stroke}"/>
      <text x="160" y="45" text-anchor="middle" fill="${common.stroke}" font-size="13" font-family="Sora,sans-serif">${title}</text>
      <text x="160" y="140" text-anchor="middle" fill="${common.stroke}" font-size="11" font-family="Sora,sans-serif">Focus on controlled form</text>
    </svg>`;
}

export function getDiagram(id) {
  return diagrams[id] ?? makeDiagram(id);
}
