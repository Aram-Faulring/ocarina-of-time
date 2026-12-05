// YouTube Ocarina — Play with number keys 1-9 (and 0 to reset)

const NOTES = [
  { key: '1', note: 'D4', solfege: 'Ré', freq: 293.66, x: 33, y: 50 },
  { key: '2', note: 'E4', solfege: 'Mi', freq: 329.63, x: 48, y: 42 },
  { key: '3', note: 'F4', solfege: 'Fá', freq: 349.23, x: 61, y: 44 },
  { key: '4', note: 'G4', solfege: 'Sol', freq: 392.00, x: 74, y: 55 },
  { key: '5', note: 'A4', solfege: 'Lá', freq: 440.00, x: 26, y: 65 },
  { key: '6', note: 'B4', solfege: 'Si', freq: 493.88, x: 38, y: 73 },
  { key: '7', note: 'C5', solfege: 'Dó', freq: 523.25, x: 52, y: 71 },
  { key: '8', note: 'D5', solfege: 'Ré', freq: 587.33, x: 63, y: 61 },
  { key: '9', note: 'E5', solfege: 'Mi', freq: 659.25, x: 46, y: 57 },
];

const SONGS = [
  {
    id: 'zeldas-lullaby',
    title: "Zelda's Lullaby",
    tempoMs: 400,
    notes: [
      '6:2', '8:1', '5:2', '4:0.5', '5:0.5',
      '6:2', '8:1', '5:2.5', '-:0.5',
      '6:2', '8:1', '9:2', '8:1',
      '7:2', '6:0.5', '5:0.5', '5:2.5',
    ],
  },
  {
    id: 'eponas-song',
    title: "Epona's Song",
    tempoMs: 360,
    notes: [
      '8:0.75', '6:0.75', '5:2',
      '8:0.75', '6:0.75', '5:2',
      '8:0.75', '6:0.75', '5:1', '6:1', '5:2.5',
    ],
  },
  {
    id: 'sarias-song',
    title: "Saria's Song",
    tempoMs: 280,
    notes: [
      '3:0.5', '5:0.5', '6:1',
      '3:0.5', '5:0.5', '6:1',
      '3:0.5', '5:0.5', '6:0.5', '9:0.5', '8:1',
      '6:0.5', '7:0.5', '6:0.5', '4:0.5', '2:1.5',
      '1:0.5', '2:0.5', '4:0.5', '2:2',
    ],
  },
  {
    id: 'suns-song',
    title: "Sun's Song",
    tempoMs: 300,
    notes: [
      '5:0.5', '3:0.5', '8:1.5', '-:0.5',
      '5:0.5', '3:0.5', '8:1.5', '-:0.5',
      '5:0.5', '3:0.5', '8:1.5',
    ],
  },
  {
    id: 'song-of-time',
    title: 'Song of Time',
    tempoMs: 380,
    notes: [
      '5:1', '1:2', '3:1',
      '5:1', '1:2', '3:1',
      '5:0.5', '7:0.5', '6:1', '4:1', '3:0.5', '4:0.5', '5:1',
      '1:1', '7:0.5', '2:0.5', '1:2',
    ],
  },
  {
    id: 'song-of-storms',
    title: 'Song of Storms',
    tempoMs: 280,
    notes: [
      '1:0.5', '3:0.5', '8:2',
      '1:0.5', '3:0.5', '8:2',
      '9:1.5', 'F5:0.5', '9:0.5', 'F5:0.5', '9:0.5', '7:0.5', '5:1.5',
      '5:0.5', '1:0.5', '3:0.5', '4:0.5', '5:2',
      '5:0.5', '1:0.5', '3:0.5', '4:0.5', '2:2',
    ],
  },
  {
    id: 'scarecrows-song',
    title: "Scarecrow's Song",
    tempoMs: 320,
    notes: ['1:1', '5:1', '1:1', '5:1', '6:1', '5:1', '3:1', '1:2'],
  },
  {
    id: 'minuet-of-forest',
    title: 'Minuet of Forest',
    tempoMs: 340,
    notes: ['1:0.75', '8:0.75', '6:1', '5:1', '6:1', '5:2'],
  },
  {
    id: 'bolero-of-fire',
    title: 'Bolero of Fire',
    tempoMs: 320,
    notes: ['3:0.75', '1:0.75', '3:0.75', '1:0.75', '5:0.75', '3:0.75', '5:0.75', '3:2'],
  },
  {
    id: 'serenade-of-water',
    title: 'Serenade of Water',
    tempoMs: 380,
    notes: ['1:1', '3:1', '5:1', '5:1', '6:2.5'],
  },
  {
    id: 'requiem-of-spirit',
    title: 'Requiem of Spirit',
    tempoMs: 400,
    notes: ['1:1.5', '3:0.75', '1:0.75', '5:1', '3:1', '1:2.5'],
  },
  {
    id: 'nocturne-of-shadow',
    title: 'Nocturne of Shadow',
    tempoMs: 360,
    notes: ['6:1.5', '5:1.5', '5:0.75', '1:0.75', '6:0.75', '5:0.75', '3:2'],
  },
  {
    id: 'prelude-of-light',
    title: 'Prelude of Light',
    tempoMs: 350,
    notes: ['8:1', '5:1.5', '8:0.75', '5:0.75', '6:1', '8:2.5'],
  },
  {
    id: 'kokiri-forest',
    title: 'Kokiri Forest',
    tempoMs: 280,
    notes: [
      '3:0.5', '5:0.5', '7:1', '5:0.5', '4:0.5', '5:0.5', 'Bb4:0.5', '7:1',
      '8:0.5', 'F5:0.5', '9:0.5', '7:0.5', '5:1', '4:0.5', '3:1.5', '-:0.5',
      '3:0.5', '5:0.5', '7:1', '5:0.5', '4:0.5', '5:0.5', 'Bb4:0.5', '7:1',
      '8:0.5', 'F5:0.5', '9:0.5', '7:0.5', '8:0.5', '9:0.5', 'F5:2',
    ],
  },
  {
    id: 'gerudo-valley',
    title: 'Gerudo Valley',
    tempoMs: 250,
    notes: [
      '2:0.5', '5:0.5', '6:0.5', '7:1.5',
      '2:0.5', '5:0.5', '6:0.5', '7:1.5',
      '3:0.5', '5:0.5', '6:0.5', '7:1.5',
      '3:0.5', '5:0.5', '6:0.5', '7:1.5',
      '1:0.5', '4:0.5', '5:0.5', '6:1.5',
      '1:0.5', '4:0.5', '5:0.5', '6:1.5',
      '5:0.5', '6:0.5', '5:0.5', 'G#4:2', '-:0.5',
      '9:0.5', '7:0.5', '6:0.5', '5:0.5', '9:0.5', 'G5:0.5', 'G5:0.5', 'F5:1',
      '8:0.5', '6:0.5', '5:0.5', '4:0.5', '3:0.5', '2:0.5', '3:0.5', '2:1.5',
    ],
  },
  {
    id: 'hyrule-field',
    title: 'Hyrule Field',
    tempoMs: 280,
    notes: [
      '1:0.5', '4:0.5', '6:1', '5:0.5', '4:0.5', '6:0.5', '8:1.5', '-:0.5',
      '8:0.5', '7:0.5', '6:0.5', '5:0.5', '4:0.5', 'F#4:0.5', '4:0.5', '5:1.5', '-:0.5',
      '1:0.5', '4:0.5', '6:1', '5:0.5', '4:0.5', '6:0.5', '8:1.5', '-:0.5',
      '9:0.5', '8:0.5', '6:0.5', '4:0.5', '5:0.5', '6:0.5', '4:2',
    ],
  },
];

// Extra songs displayed in Extra Songbook
const SECRET_SONGS = [
  {
    id: 'rick-roll',
    title: 'Never Gonna Give You Up',
    tempoMs: 300,
    notes: [
      '3:0.5', '4:0.5', 'Bb4:0.5', '4:0.5', 'D5:0.75', 'D5:0.75', 'C5:1.5',
      '3:0.5', '4:0.5', 'Bb4:0.5', '4:0.5', 'C5:0.75', 'C5:0.75', 'Bb4:0.75', '5:0.5', '4:1',
      '3:0.5', '4:0.5', 'Bb4:0.5', '4:0.5', 'Bb4:1', '7:0.5', '5:0.75', '4:0.5', '3:0.75', '3:0.5', '7:0.75', 'Bb4:1.5',
      '3:0.5', '4:0.5', 'Bb4:0.5', '4:0.5', 'D5:0.75', 'D5:0.75', 'C5:1.5',
      '3:0.5', '4:0.5', 'Bb4:0.5', '4:0.5', 'F5:1', '5:0.5', 'Bb4:0.75', '5:0.5', '4:1',
      '3:0.5', '4:0.5', 'Bb4:0.5', '4:0.5', 'Bb4:1', '7:0.5', '5:0.75', '4:0.5', '3:0.75', '3:0.5', '7:0.75', 'Bb4:2',
    ],
  },
  {
    id: 'say-my-name-beetlejuice',
    title: 'Say My Name (Beetlejuice)',
    tempoMs: 320,
    notes: [
      // "All you gotta do is say my name!"
      '3:0.5', '3:0.5', '3:0.5', '3:0.5', '4:0.5', '5:0.5', '7:1', '5:0.5', '3:1.5', '-:0.5',
      // "Girl, just say it three times in a row!"
      '3:0.5', '3:0.5', '3:0.5', '3:0.5', '4:0.5', '5:0.5', 'Bb4:0.5', '5:0.5', '4:1.5', '-:0.5',
      // "Then you won't believe how far I'll go!"
      '4:0.5', '4:0.5', '4:0.5', '4:0.5', '5:0.5', 'Bb4:0.5', '7:1', 'Bb4:0.5', '5:1.5', '-:0.5',
      // "I'm on the bench, but coach just put me in the game!"
      '5:0.5', '5:0.5', '5:0.5', 'Bb4:0.5', '7:0.5', 'Bb4:0.5', '5:0.5', '4:0.5', '3:0.5', '4:0.5', '5:0.5', '4:1.5', '-:0.5',
      // "All you gotta do is say my name!"
      '3:0.5', '3:0.5', '3:0.5', '3:0.5', '4:0.5', '5:0.5', '7:1', '8:0.5', 'F5:2',
    ],
  },
  {
    id: 'thick-of-it-ksi',
    title: 'Thick of It (KSI)',
    tempoMs: 260,
    notes: [
      '9:0.5', '9:0.5', '9:0.5', '8:0.5', '7:0.5', '5:0.5', '7:0.5', '8:0.5', '7:0.5', '5:1', '-:0.5',
      '5:0.5', '7:0.5', '8:0.5', '7:0.5', '5:0.5', '7:0.5', '8:0.5', '7:0.5', '5:0.5', '4:1', '-:0.5',
      '9:0.5', '9:0.5', '9:0.5', '8:0.5', '7:0.5', '5:0.5', '7:0.5', '8:0.5', '7:0.5', '5:1', '-:0.5',
      '5:0.5', '7:0.5', '8:0.5', '9:0.5', '8:0.5', '7:0.5', '5:0.5', '7:0.5', '8:0.5', '5:2',
    ],
  },
  {
    id: 'erika',
    title: 'Erika',
    tempoMs: 340,
    notes: [
      '2:0.5', '3:0.5', '4:1', '4:0.5', '4:0.5', '7:1', '7:1', '9:1', '9:1', '8:0.75', '7:0.5', '6:1',
      '5:0.5', '6:0.5', '7:0.5', '8:0.5', '9:1', '7:1.5', '-:0.5',
      '2:0.5', '3:0.5', '4:1', '4:0.5', '4:0.5', '7:1', '7:1', '9:1', '9:1', '8:0.75', '7:0.5', '6:1',
      '5:0.5', '6:0.5', '7:0.5', '8:0.5', '9:1', '7:2',
    ],
  },
  {
    id: 'pirates-of-the-caribbean',
    title: 'Pirates of the Caribbean',
    tempoMs: 185,
    notes: [
      '5:1', '7:1',
      '8:2', '8:1', '8:1', '9:1', 'F5:2', 'F5:1',
      'F5:1', 'G5:1', '9:2', '9:1', '8:1', '7:1', '8:3',
      '5:1', '7:1',
      '8:2', '8:1', '8:1', '9:1', 'F5:2', 'F5:1',
      'F5:1', 'G5:1', '9:2', '9:1', '8:1', '7:1', '8:3',
      '5:1', '7:1',
      '8:2', '8:1', '8:1', 'F5:1', 'G5:2', 'G5:1',
      'G5:1', 'A5:1', 'Bb5:2', 'Bb5:1', 'A5:1', 'G5:1', 'A5:1', '8:2',
      '8:1', '9:1', 'F5:2', 'F5:1', 'G5:1', 'A5:1', '8:2',
      '8:1', 'F5:1', '9:2', '9:1', '8:1', '7:1', '8:4',
    ],
  },
  {
    id: 'hedwigs-theme',
    title: "Hedwig's Theme (Harry Potter)",
    tempoMs: 240,
    notes: [
      '6:1',
      '9:3', 'G5:1', 'F#5:2',
      '9:4', 'B5:2',
      'A5:5', 'F#5:5',
      '9:3', 'G5:1', 'F#5:2',
      'Eb5:4', 'F5:2', '6:5', '-:1',
      '6:1',
      '9:3', 'G5:1', 'F#5:2',
      '9:4', 'B5:2',
      'D6:4', 'C#6:2', 'C6:4', 'G#5:2',
      'C6:3', 'B5:1', 'Bb5:2', 'Bb4:4', 'G5:2', '9:5',
    ],
  },
  {
    id: 'imperial-march',
    title: 'Imperial March (Star Wars)',
    tempoMs: 420,
    notes: [
      '4:1', '4:1', '4:1', 'Eb4:0.75', 'Bb4:0.25', '4:1', 'Eb4:0.75', 'Bb4:0.25', '4:2',
      '8:1', '8:1', '8:1', 'Eb5:0.75', 'Bb4:0.25', 'F#4:1', 'Eb4:0.75', 'Bb4:0.25', '4:2',
      'G5:1', '4:0.75', '4:0.25', 'G5:1', 'F#5:0.75', 'F5:0.25', '9:0.25', 'Eb5:0.25', '9:0.5', '-:0.5',
      'G#4:0.5', 'C#5:1', '7:0.75', '6:0.25',
      'Bb4:0.25', '5:0.25', 'Bb4:0.5', '-:0.5', 'Eb4:0.5', 'F#4:1', 'Eb4:0.75', 'F#4:0.25',
      'Bb4:1', '4:0.75', 'Bb4:0.25', '8:2',
    ],
  },
  {
    id: 'all-star',
    title: 'All Star (Smash Mouth)',
    tempoMs: 320,
    notes: [
      '3:1', '7:0.5', '5:0.5', '5:1', '4:0.5', '3:0.5', '3:0.5', 'Bb4:1', '5:0.5', '5:0.5', '4:0.5', '4:0.5', '3:1',
      '3:0.5', '7:0.5', '5:0.5', '5:0.5', '4:0.5', '4:0.5', '3:0.5', '3:0.5', '1:1.5', '-:0.5',
      '3:0.5', '3:0.5', '1:0.5', '3:0.5', '3:0.5', '1:0.5', '3:0.5', '3:0.5', 'Bb4:0.5', '5:0.5', '4:0.5', '3:1.5', '-:0.5',
      '3:0.5', '3:0.5', '1:0.5', '3:0.5', '3:0.5', '1:0.5', '3:0.5', '3:0.5', 'Bb4:0.5', '5:0.5', '4:0.5', '3:2',
    ],
  },
  {
    id: 'sugar-plum-fairy',
    title: 'Dance of the Sugar Plum Fairy',
    tempoMs: 260,
    notes: [
      'G5:0.5', '9:0.5', 'G5:1', 'F#5:1', 'Eb5:1', '9:1',
      '8:0.5', '8:0.5', '8:1', 'C#5:0.5', 'C#5:0.5', 'C#5:1', '7:0.5', '7:0.5', '7:1',
      '6:0.5', '9:0.5', '7:0.5', '9:0.5', '6:2', '-:0.5',
      'G5:0.5', '9:0.5', 'G5:1', 'F#5:1', 'Eb5:1', '9:1',
      'G5:0.5', 'F#5:0.5', 'B5:1', 'A5:1', 'G5:1', 'F#5:1',
      '9:0.5', 'F#5:0.5', 'G5:0.5', 'A5:0.5', 'B5:1', '9:2',
    ],
  },
  {
    id: 'jurassic-park',
    title: 'Jurassic Park',
    tempoMs: 420,
    notes: [
      '7:0.5', '6:0.5', '7:1.5', '4:1', '3:2', '-:0.5',
      '7:0.5', '6:0.5', '7:1.5', '4:1', '3:2', '-:0.5',
      '7:0.5', '6:0.5', '7:1', '8:0.5', '8:1', 'F5:2',
      'F5:0.5', '9:0.5', '7:1', '8:0.5', '6:0.5', '4:1.5',
      '9:0.5', '7:0.5', '8:1.5', '4:0.5', '7:1', '3:2', '-:0.5',
      '7:0.5', '6:0.5', '7:1.5', '4:1', '3:2.5',
    ],
  },
  {
    id: 'cantina-band',
    title: 'Cantina Band (Star Wars)',
    tempoMs: 230,
    notes: [
      '5:0.75', '8:0.75', '5:0.75', '8:0.75',
      '5:0.5', '8:0.75', '5:0.75', 'G#4:0.5', '5:1',
      '4:0.5', 'F#4:0.5', '4:0.5', '3:0.5', '1:1.5', '-:0.5',
      '5:0.75', '8:0.75', '5:0.75', '8:0.75',
      '5:0.5', '8:0.75', '5:0.75', 'G#4:0.5', '5:1',
      '7:0.75', 'Bb4:0.5', '5:0.5', '4:0.5', '3:0.5', '1:1.5',
    ],
  },
  {
    id: 'super-mario-bros',
    title: 'Super Mario Bros.',
    tempoMs: 220,
    notes: [
      '9:0.5', '9:1', '9:1', '7:0.5', '9:1', 'G5:2', '4:2',
      '7:1.5', '4:1.5', '2:1.5', '5:1', '6:1', 'Bb4:0.5', '5:1',
      '4:0.7', '9:0.7', 'G5:0.7', 'A5:1', 'F5:0.5', 'G5:0.5', '-:0.5', '9:1', '7:0.5', '8:0.5', '6:1.5',
    ],
  },
  {
    id: 'mission-impossible',
    title: 'Mission: Impossible',
    tempoMs: 250,
    notes: [
      '4:1.5', '4:1.5', 'Bb4:1', '7:1',
      '4:1.5', '4:1.5', '3:1', 'F#4:1',
      '4:1.5', '4:1.5', 'Bb4:1', '7:1',
      '4:1.5', '4:1.5', '3:1', 'F#4:1',
      'Bb5:0.5', 'G5:0.5', '8:3.5', '-:0.5',
      'Bb5:0.5', 'G5:0.5', 'C#5:3.5', '-:0.5',
      'Bb5:0.5', 'G5:0.5', '7:3.5', '-:0.5',
      'Bb4:0.5', '7:2.5',
    ],
  },
  {
    id: 'final-countdown',
    title: 'The Final Countdown (Europe)',
    tempoMs: 260,
    notes: [
      '9:0.5', '8:0.5', '9:1.5', '5:1.5', '-:0.5',
      'F5:0.5', '9:0.5', 'F5:0.5', '9:0.5', '8:1.5', '-:0.5',
      'F5:0.5', '9:0.5', 'F5:1.5', '5:1.5', '-:0.5',
      '8:0.5', '7:0.5', '8:0.5', '7:0.5', '6:1.5', '-:0.5',
      '6:0.5', '7:0.5', '8:1.5', '7:0.5', '6:0.5', '5:0.5', 'G#4:0.5', '5:2',
    ],
  },
];

// Note / Rhythm Helpers
const SEMITONES = {
  C: 0, 'C#': 1, Db: 1,
  D: 2, 'D#': 3, Eb: 3,
  E: 4, F: 5, 'F#': 6, Gb: 6,
  G: 7, 'G#': 8, Ab: 8,
  A: 9, 'A#': 10, Bb: 10,
  B: 11,
};

function noteNameToFreq(name) {
  const m = /^([A-G](?:#|b)?)(\d)$/.exec(name);
  if (!m) return null;
  const semi = SEMITONES[m[1]];
  if (semi === undefined) return null;
  const octave = parseInt(m[2], 10);
  const midi = (octave + 1) * 12 + semi;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function resolvePlayableNote(token) {
  // Exact hole key ('1'-'9')
  const direct = NOTES.find((n) => n.key === token);
  if (direct) return { ...direct, voiceId: token, holeKey: token };

  // Half-hole sharp ('1#'-'9#')
  if (/^[1-9]#$/.test(token)) {
    const base = NOTES.find((n) => n.key === token[0]);
    if (base) {
      return {
        key: token,
        holeKey: base.key,
        voiceId: token,
        note: `${base.note[0]}♯${base.note.slice(1)}`,
        solfege: `${base.solfege}♯`,
        freq: base.freq * Math.pow(2, 1 / 12),
      };
    }
  }

  // Chromatic note name ('Bb4', 'F#4', 'F5', etc.)
  const freq = noteNameToFreq(token);
  if (freq) {
    let closest = NOTES[0];
    let minDiff = Infinity;
    for (const n of NOTES) {
      const diff = Math.abs(Math.log2(freq / n.freq));
      if (diff < minDiff) {
        minDiff = diff;
        closest = n;
      }
    }
    return {
      key: token,
      holeKey: closest.key,
      voiceId: token,
      note: token.replace('#', '♯').replace('b', '♭'),
      solfege: closest.solfege,
      freq,
    };
  }

  return null;
}

function parseSongStep(entry) {
  const [rawToken, rawBeats] = String(entry).split(':');
  const beats = rawBeats ? Math.max(0.15, parseFloat(rawBeats)) : 1;
  if (rawToken === '-' || rawToken === 'R') {
    return { rest: true, token: '-', beats, label: '—' };
  }
  const label = rawToken.replace('#', '♯').replace('b', '♭');
  return { rest: false, token: rawToken, beats, label };
}

// Web Audio Ocarina Synthesizer
let audioCtx = null;
let masterBus = null;
let reverbNode = null;
let noiseBuffer = null;
const activeVoices = new Map();

function getNoiseBuffer(ctx) {
  if (noiseBuffer) return noiseBuffer;
  const length = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return noiseBuffer;
}

function getReverbNode(ctx) {
  if (reverbNode) return reverbNode;
  const duration = 1.35;
  const length = Math.floor(ctx.sampleRate * duration);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const decay = Math.pow(1 - t, 2.8);
      const white = (Math.random() * 2 - 1) * decay;
      // Gentle low-pass damping for warm ceramic hall tail
      lp = lp * 0.72 + white * 0.28;
      data[i] = lp;
    }
  }
  reverbNode = ctx.createConvolver();
  reverbNode.buffer = impulse;
  return reverbNode;
}

function getAudioContext() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioCtx();

    const compressor = audioCtx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-16, audioCtx.currentTime);
    compressor.ratio.setValueAtTime(3.5, audioCtx.currentTime);
    compressor.connect(audioCtx.destination);

    const dryGain = audioCtx.createGain();
    dryGain.gain.setValueAtTime(0.82, audioCtx.currentTime);
    dryGain.connect(compressor);

    const wetGain = audioCtx.createGain();
    wetGain.gain.setValueAtTime(0.28, audioCtx.currentTime);
    getReverbNode(audioCtx).connect(wetGain);
    wetGain.connect(compressor);

    masterBus = { dry: dryGain, wet: getReverbNode(audioCtx) };
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function startNote(token) {
  const noteObj = resolvePlayableNote(token);
  if (!noteObj) return;

  // Stop existing voice for this token if re-triggered
  if (activeVoices.has(noteObj.voiceId)) {
    stopNote(noteObj.voiceId, true);
  }

  const ctx = getAudioContext();
  const now = ctx.currentTime;

  // Main sine oscillator with subtle breath-attack pitch scoop
  const osc1 = ctx.createOscillator();
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(noteObj.freq * 0.985, now);
  osc1.frequency.exponentialRampToValueAtTime(noteObj.freq, now + 0.045);

  // Soft 2nd harmonic (triangle) for ceramic body warmth
  const osc2 = ctx.createOscillator();
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(noteObj.freq * 2 * 0.985, now);
  osc2.frequency.exponentialRampToValueAtTime(noteObj.freq * 2, now + 0.045);

  const osc2Gain = ctx.createGain();
  osc2Gain.gain.setValueAtTime(0.055, now);

  // Delayed vibrato LFO (starts straight, blooms naturally)
  const lfo = ctx.createOscillator();
  lfo.type = 'sine';
  lfo.frequency.setValueAtTime(5.3, now);
  const lfoGain = ctx.createGain();
  lfoGain.gain.setValueAtTime(0, now);
  lfoGain.gain.setValueAtTime(0, now + 0.14);
  lfoGain.gain.linearRampToValueAtTime(3.2, now + 0.36);
  lfo.connect(lfoGain);
  lfoGain.connect(osc1.frequency);

  // Breath noise ("chiff" on attack + subtle continuous air stream)
  const noiseSrc = ctx.createBufferSource();
  noiseSrc.buffer = getNoiseBuffer(ctx);
  noiseSrc.loop = true;

  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'bandpass';
  noiseFilter.frequency.setValueAtTime(Math.min(noteObj.freq * 2.1, 2400), now);
  noiseFilter.Q.setValueAtTime(2.2, now);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.001, now);
  noiseGain.gain.linearRampToValueAtTime(0.065, now + 0.015);
  noiseGain.gain.exponentialRampToValueAtTime(0.014, now + 0.09);

  // Warm ceramic low-pass filter
  const toneFilter = ctx.createBiquadFilter();
  toneFilter.type = 'lowpass';
  toneFilter.frequency.setValueAtTime(Math.min(noteObj.freq * 4.5, 4200), now);
  toneFilter.Q.setValueAtTime(0.7, now);

  // Envelope gain
  const voiceGain = ctx.createGain();
  voiceGain.gain.setValueAtTime(0.001, now);
  voiceGain.gain.exponentialRampToValueAtTime(0.32, now + 0.045);

  osc1.connect(toneFilter);
  osc2.connect(osc2Gain);
  osc2Gain.connect(toneFilter);
  noiseSrc.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(voiceGain);
  toneFilter.connect(voiceGain);

  voiceGain.connect(masterBus.dry);
  voiceGain.connect(masterBus.wet);

  osc1.start(now);
  osc2.start(now);
  lfo.start(now);
  noiseSrc.start(now);

  activeVoices.set(noteObj.voiceId, {
    osc1,
    osc2,
    lfo,
    noiseSrc,
    masterGain: voiceGain,
    holeKey: noteObj.holeKey,
  });
  updateUIForNote(noteObj);
}

function getIdlePrompt() {
  if (isFreePlay) return 'Press 1–9';
  if (isPractice) return 'Play highlighted hole';
  return 'Press Auto-Play';
}

function resetNoteDisplay() {
  clearTimeout(noteIdleTimer);
  noteIdleTimer = null;
  activeNoteEl.textContent = '—';
  activeSolfegeEl.textContent = getIdlePrompt();
  if (noteDisplayEl) noteDisplayEl.classList.remove('is-playing');
}

function stopNote(token, immediate = false) {
  const voice = activeVoices.get(token);
  if (!voice) return;

  const ctx = getAudioContext();
  const now = ctx.currentTime;
  const release = immediate ? 0.02 : 0.42;

  voice.masterGain.gain.cancelScheduledValues(now);
  voice.masterGain.gain.setValueAtTime(Math.max(voice.masterGain.gain.value, 0.001), now);
  voice.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + release);

  const stopAt = now + release + 0.02;
  voice.osc1.stop(stopAt);
  voice.osc2.stop(stopAt);
  voice.lfo.stop(stopAt);
  voice.noiseSrc.stop(stopAt);

  activeVoices.delete(token);

  // Only clear active highlight if no other voice is using this hole
  const stillUsingHole = Array.from(activeVoices.values()).some((v) => v.holeKey === voice.holeKey);
  if (!stillUsingHole) {
    const btn = document.querySelector(`.hole-btn[data-key="${voice.holeKey}"]`);
    if (btn) btn.classList.remove('active');
  }

  if (activeVoices.size === 0 && !demoTimer) {
    if (immediate) {
      resetNoteDisplay();
    } else {
      clearTimeout(noteIdleTimer);
      noteIdleTimer = setTimeout(() => {
        if (activeVoices.size === 0 && !demoTimer) resetNoteDisplay();
      }, 140);
    }
  }
}

function stopAllNotes() {
  for (const key of Array.from(activeVoices.keys())) {
    stopNote(key, true);
  }
  resetNoteDisplay();
}

// UI Elements
const mainStageEl = document.querySelector('.main-stage');
const songbookCardEl = document.querySelector('.songbook-card');
const freePlayBtn = document.getElementById('free-play-btn');
const songbookModeBtn = document.getElementById('songbook-mode-btn');
const holesGrid = document.getElementById('holes-grid');
const noteDisplayEl = document.querySelector('.note-display');
const activeNoteEl = document.getElementById('active-note');
const activeSolfegeEl = document.getElementById('active-solfege');
const songTabsEl = document.getElementById('song-tabs');
const songTitleEl = document.getElementById('song-title');
const songNotesEl = document.getElementById('song-notes');
const practiceBtn = document.getElementById('practice-btn');
const practiceStatusEl = document.getElementById('practice-status');
const playDemoBtn = document.getElementById('play-demo-btn');
const restartSongBtn = document.getElementById('restart-song-btn');
const secretSongbookEl = document.getElementById('secret-songbook');
const secretSongsListEl = document.getElementById('secret-songs-list');

// Songbook State
let isFreePlay = false;
let isPractice = false;
let currentSong = SONGS[0];
let songIndex = 0;
let demoTimer = null;
let noteIdleTimer = null;
let wrongChipTimer = null;
let practiceHits = 0;
let practiceTotal = 0;
let practiceStreak = 0;
const demoNoteTimers = new Set();

// Build Ocarina Holes
const heldPointerVoices = new Map();
const heldKeyVoices = new Map();

function areHolesInteractive() {
  return isFreePlay || isPractice;
}

function syncHoleInteractivity() {
  const interactive = areHolesInteractive();
  mainStageEl.classList.toggle('practice', isPractice && !isFreePlay);
  document.querySelectorAll('.hole-btn').forEach((b) => {
    b.disabled = !interactive;
    b.tabIndex = interactive ? 0 : -1;
    if (isFreePlay) b.classList.remove('guided');
  });
}

function resetPracticeStats() {
  practiceHits = 0;
  practiceTotal = 0;
  practiceStreak = 0;
  clearTimeout(wrongChipTimer);
  wrongChipTimer = null;
}

function advancePastRests() {
  while (songIndex < currentSong.notes.length) {
    const step = parseSongStep(currentSong.notes[songIndex]);
    if (!step.rest) break;
    songIndex += 1;
  }
}

function updatePracticeStatus(feedbackText = null, isWrong = false) {
  if (!practiceStatusEl) return;
  if (!isPractice || isFreePlay) {
    practiceStatusEl.hidden = true;
    practiceStatusEl.classList.remove('is-complete', 'is-wrong');
    practiceStatusEl.textContent = '';
    return;
  }

  practiceStatusEl.hidden = false;
  const accuracy = practiceTotal > 0 ? Math.round((practiceHits / practiceTotal) * 100) : 100;
  const isComplete = songIndex >= currentSong.notes.length;
  practiceStatusEl.classList.toggle('is-complete', isComplete && !isWrong);
  practiceStatusEl.classList.toggle('is-wrong', isWrong);

  if (feedbackText) {
    practiceStatusEl.textContent = `${feedbackText} • Accuracy ${accuracy}% (${practiceHits}/${practiceTotal})`;
    return;
  }

  if (isComplete) {
    practiceStatusEl.textContent = `Song complete! Accuracy ${accuracy}% (${practiceHits}/${practiceTotal})`;
    return;
  }

  const step = parseSongStep(currentSong.notes[songIndex]);
  const expected = resolvePlayableNote(step.token);
  const nextLabel = expected ? `Next: Hole ${expected.holeKey} (${expected.note})` : 'Next note';
  const stats = practiceTotal > 0
    ? `Accuracy ${accuracy}% • Streak ${practiceStreak}`
    : 'Press 1–9 or tap the highlighted hole';
  practiceStatusEl.textContent = `${nextLabel} • ${stats}`;
}

function setPractice(active) {
  isPractice = active && !isFreePlay;
  if (practiceBtn) {
    practiceBtn.setAttribute('aria-pressed', String(isPractice));
    practiceBtn.textContent = isPractice ? 'Practicing' : 'Practice';
  }
  if (isPractice) {
    stopDemo();
    stopAllNotes();
    if (songIndex >= currentSong.notes.length) {
      songIndex = 0;
    }
    resetPracticeStats();
    advancePastRests();
  }
  syncHoleInteractivity();
  if (!isFreePlay) {
    renderSongNotes();
    updatePracticeStatus();
    if (activeVoices.size === 0 && !demoTimer) resetNoteDisplay();
  }
}

function flashWrongChip() {
  const currentChip = songNotesEl.querySelector('.song-chip.current');
  if (!currentChip) return;
  currentChip.classList.add('wrong');
  clearTimeout(wrongChipTimer);
  wrongChipTimer = setTimeout(() => {
    currentChip.classList.remove('wrong');
  }, 320);
}

function handleManualPlay(token) {
  if (isFreePlay) {
    startNote(token);
    return token;
  }
  if (!isPractice) return null;

  if (songIndex >= currentSong.notes.length) {
    startNote(token);
    return token;
  }

  advancePastRests();
  if (songIndex >= currentSong.notes.length) {
    startNote(token);
    return token;
  }

  const step = parseSongStep(currentSong.notes[songIndex]);
  const expected = resolvePlayableNote(step.token);
  const playedHoleKey = token[0];
  practiceTotal += 1;

  if (expected && playedHoleKey === expected.holeKey) {
    practiceHits += 1;
    practiceStreak += 1;
    startNote(step.token);
    songIndex += 1;
    advancePastRests();
    renderSongNotes();
    updatePracticeStatus();
    return step.token;
  }

  practiceStreak = 0;
  startNote(token);
  flashWrongChip();
  if (expected) {
    updatePracticeStatus(`Try Hole ${expected.holeKey} (${expected.note})`, true);
  }
  return token;
}

NOTES.forEach((n) => {
  const btn = document.createElement('button');
  btn.className = 'hole-btn';
  btn.dataset.key = n.key;
  btn.style.left = `${n.x}%`;
  btn.style.top = `${n.y}%`;
  btn.disabled = !areHolesInteractive();
  btn.tabIndex = areHolesInteractive() ? 0 : -1;
  btn.setAttribute('aria-label', `Key ${n.key}: ${n.note} (${n.solfege})`);
  btn.innerHTML = `
    <span class="hole-key">${n.key}</span>
    <span class="hole-note">${n.note}</span>
    <span class="hole-solfege">${n.solfege}</span>
  `;

  btn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const played = handleManualPlay(n.key);
    if (played) heldPointerVoices.set(n.key, played);
  });
  const releasePointer = () => {
    const played = heldPointerVoices.get(n.key);
    if (played) {
      heldPointerVoices.delete(n.key);
      stopNote(played);
    }
  };
  btn.addEventListener('pointerup', releasePointer);
  btn.addEventListener('pointerleave', releasePointer);
  btn.addEventListener('pointercancel', releasePointer);

  holesGrid.appendChild(btn);
});

function updateUIForNote(noteObj) {
  clearTimeout(noteIdleTimer);
  noteIdleTimer = null;
  if (noteDisplayEl) noteDisplayEl.classList.add('is-playing');
  activeNoteEl.textContent = noteObj.note;
  const keyLabel = noteObj.key.endsWith('#')
    ? `Shift+${noteObj.holeKey}`
    : /^[1-9]$/.test(noteObj.key)
      ? `Key ${noteObj.key}`
      : `Hole ${noteObj.holeKey}`;
  activeSolfegeEl.textContent = `${keyLabel} • ${noteObj.solfege}`;
  const btn = document.querySelector(`.hole-btn[data-key="${noteObj.holeKey}"]`);
  if (btn) btn.classList.add('active');
}

function setMode(freePlay) {
  isFreePlay = freePlay;
  if (freePlay) isPractice = false;
  freePlayBtn.setAttribute('aria-pressed', String(freePlay));
  songbookModeBtn.setAttribute('aria-pressed', String(!freePlay));
  mainStageEl.classList.toggle('free-play', freePlay);
  songbookCardEl.hidden = freePlay;
  secretSongbookEl.hidden = freePlay;
  if (practiceBtn) {
    practiceBtn.setAttribute('aria-pressed', String(isPractice));
    practiceBtn.textContent = isPractice ? 'Practicing' : 'Practice';
  }

  heldPointerVoices.clear();
  heldKeyVoices.clear();
  stopDemo();
  stopAllNotes();

  syncHoleInteractivity();
  updatePracticeStatus();

  if (!freePlay) {
    renderSongNotes();
  }
}

freePlayBtn.addEventListener('click', () => setMode(true));
songbookModeBtn.addEventListener('click', () => setMode(false));
if (practiceBtn) {
  practiceBtn.addEventListener('click', () => setPractice(!isPractice));
}

const SONG_ICONS = {
  // 1. Zelda's Lullaby — Triforce
  'zeldas-lullaby': `<svg viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12,3 7.2,11.5 16.8,11.5"/>
    <polygon points="7.2,12.2 2.4,20.5 12,20.5"/>
    <polygon points="16.8,12.2 12,20.5 21.6,20.5"/>
  </svg>`,

  // 2. Song of Time — Crest (top wings, central diamond, pedestal, side rays)
  'song-of-time': `<svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M5.5 4.2L8.2 7.5H6.3L4 4.8l1.5-.6zm13 0L20 4.8 17.7 7.5h-1.9l2.7-3.3z"/>
    <polygon points="12,3.5 14.3,6.6 12,9.7 9.7,6.6"/>
    <polygon points="12,5.3 13,6.6 12,7.9 11,6.6" fill="#0d0c0a"/>
    <path d="M9.4 10.6h5.2l-1.3 5h1.8l1.2 4.2H7.7l1.2-4.2h1.8l-1.3-5z"/>
    <path d="M4.2 10.2l3.8 1.2-.5 1.5-3.8-1.2.5-1.5zm15.6 0l.5 1.5-3.8 1.2-.5-1.5 3.8-1.2zm-16.2 4l4-.2.1 1.6-4 .2-.1-1.6zm16.8 0l-.1 1.6-4-.2.1-1.6 4 .2z"/>
  </svg>`,

  // 3. Sun's Song — Bold Sun with triangular rays + Crescent Moon at bottom-left
  'suns-song': `<svg viewBox="0 0 24 24" fill="currentColor">
    <circle cx="14.2" cy="9.6" r="3.6"/>
    <polygon points="14.2,2.5 13,5.1 15.4,5.1"/>
    <polygon points="14.2,16.7 13,14.1 15.4,14.1"/>
    <polygon points="21.3,9.6 18.7,8.4 18.7,10.8"/>
    <polygon points="7.1,9.6 9.7,8.4 9.7,10.8"/>
    <polygon points="19.3,4.5 16.7,5.7 18.1,7.1"/>
    <polygon points="9.1,4.5 11.7,5.7 10.3,7.1"/>
    <polygon points="19.3,14.7 18.1,12.1 16.7,13.5"/>
    <path d="M3.4 13.8a6.2 6.2 0 0 0 10.6 5.2 4.8 4.8 0 0 1-7.4-6.1 6.2 6.2 0 0 0-3.2.9z"/>
  </svg>`,

  // 4. Song of Storms — Crisp layered Tornado
  'song-of-storms': `<svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M5.2 6.8C5.2 4.6 8.6 3.5 12.6 3.5c4.2 0 6.8 1.4 6.8 3.1 0 1.4-2.2 2.4-5.4 2.7-2.6.2-5.4.5-6.2 1.2 1.6-.3 4.2-.2 6.5.2 2.4.4 3.9 1.2 3.9 2.3 0 1.4-2.4 2.4-5.6 2.6-2.4.2-4.2.5-5.1 1.1 1.4-.1 3.3 0 4.8.4 1.8.4 2.8 1.1 2.8 1.9 0 1.2-2.2 2-5.3 2.1l2.8 1.9-5.6-1.3c-1.8-.4-2.3-1.3-2.3-2.1 0-.9 1.3-1.7 3.2-2.1-1.7-.4-2.6-1.2-2.6-2.1 0-.9 1.1-1.7 2.8-2.1-2-.5-3.1-1.4-3.1-2.5 0-1.1 1.1-1.9 2.8-2.3-1.7-.5-2.6-1.3-2.6-2.7z"/>
  </svg>`,

  // 5. Epona's Song — Horse head facing left with mane tufts
  'eponas-song': `<svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M13.8 3.2l1.2 2.6 1.8-1.4.3 2.8 2.4 1.2-1.4 1.8 1.6 1.5-1.6 1.6 1.2 1.8-1.8 1.2.4 4.2h-4.6l-.5-4.5-3.2.6-3.1 1.2-2.1-1.8 1.5-2.5 2.7-2.8.8-3.8 2.4-1.5 2-.8zm-4.5 6.8a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8z"/>
  </svg>`,

  // 6. Saria's Song — Saria profile facing LEFT, pointed ear to the right
  'sarias-song': `<svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M13.5 3.8c3.6 0 6.2 2.5 6.2 6.2l2.2.8-2.8 2.2c-.3 1.8-1.3 3.2-2.8 4l-.2 3.2h-4.8l.3-3.1-3.1-.5-.5-2-1.8-.6 1.1-2-.8-1.8C6.9 6.6 9.5 3.8 13.5 3.8zm-4.3 5.7a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6z"/>
    <path d="M7.5 6.4c2.4-1.2 5.4-1.2 8.2.4l-1 1.3c-2.3-1-4.8-1-7.2-.2V6.4z" fill="#0d0c0a"/>
  </svg>`,

  // 7. Scarecrow's Song — Dancing Pierre with pointed hat & splayed pose
  'scarecrows-song': `<svg viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12,2.5 8.5,6.8 15.5,6.8"/>
    <rect x="6.5" y="6.8" width="11" height="1.5" rx="0.7"/>
    <circle cx="12" cy="10.1" r="1.8"/>
    <path d="M6.2 11.2l3.8 1.2h4l3.5-2 1.2 1.7-3.4 2.2.8 3.2-2.2.3-1.4-2.2-1.6 3.8-2.1-.6 1.6-3.7-1.9 1-1.3-1.4 2.1-1.5-4.1-1.2.4-1.8z"/>
  </svg>`,

  // 8. Minuet of Forest — 3 cleanly separated swirling green blades
  'minuet-of-forest': `<svg viewBox="0 0 24 24" fill="#65b864">
    <path d="M12.3 3.5c3.8.2 6.7 2.8 7 6.2-2.2-1.5-4.8-1.8-7-.8-1.6.7-2.8 2-3.2 3.6-.8-3.4.4-6.9 3.2-9z"/>
    <path d="M19.8 14.5c-1.8 3.3-5.5 4.8-8.8 3.5 2.4-.9 4-3 4.3-5.4.2-1.7-.3-3.4-1.5-4.6 3.4 1.1 5.8 3.6 6 6.5z"/>
    <path d="M6.6 17.8c-2.6-2.7-2.7-7.1-.1-9.9-.4 2.6.6 5 2.5 6.4 1.4 1 3.1 1.4 4.8.9-2.2 2.4-5 3.4-7.2 2.6z"/>
  </svg>`,

  // 9. Bolero of Fire — Bold red crescent flame cradling inner tongues
  'bolero-of-fire': `<svg viewBox="0 0 24 24" fill="#d9534f">
    <path d="M14.2 3.2c-5.4.9-9.5 5.4-9.5 11.1 0 3.9 3.1 6.7 7.4 6.7 4.7 0 8.2-3.6 8.2-8.2 0-1.5-.4-2.9-1.1-4.1-.4 1.8-1.6 3.1-3.2 3.6.9-1.8.8-4-.5-5.6-.4 1.6-1.5 2.8-3 3.3-.6-2.4.1-4.9 1.7-6.8z"/>
  </svg>`,

  // 10. Serenade of Water — 6 distinct thick periwinkle petals
  'serenade-of-water': `<svg viewBox="0 0 24 24" fill="#6684f2">
    <polygon points="12,2.5 13.8,6.2 12,10.5 10.2,6.2"/>
    <polygon points="12,21.5 13.8,17.8 12,13.5 10.2,17.8"/>
    <polygon points="3.8,7.2 7.8,7.5 10.7,11.2 6.5,11"/>
    <polygon points="20.2,16.8 16.2,16.5 13.3,12.8 17.5,13"/>
    <polygon points="3.8,16.8 6.5,13 10.7,12.8 7.8,16.5"/>
    <polygon points="20.2,7.2 17.5,11 13.3,11.2 16.2,7.5"/>
  </svg>`,

  // 11. Requiem of Spirit — Full circular amber emblem split by a clean S-curve
  'requiem-of-spirit': `<svg viewBox="0 0 24 24" fill="#d68847">
    <path d="M11.6 3.5a8.5 8.5 0 0 0 0 17c-1.8-2.2-1.8-5.1 0-8.5 1.8-3.4 1.8-6.3 0-8.5z"/>
    <path d="M12.4 20.5a8.5 8.5 0 0 0 0-17c1.8 2.2 1.8 5.1 0 8.5-1.8 3.4-1.8 6.3 0 8.5z"/>
  </svg>`,

  // 12. Nocturne of Shadow — Bold downward purple triangle with 3 dots
  'nocturne-of-shadow': `<svg viewBox="0 0 24 24" fill="#9b5de5">
    <polygon points="6.2,7.5 17.8,7.5 12,17.5"/>
    <circle cx="12" cy="4.2" r="2.2"/>
    <circle cx="5.6" cy="18.2" r="2.2"/>
    <circle cx="18.4" cy="18.2" r="2.2"/>
  </svg>`,

  // 13. Prelude of Light — 3 inward triangles alternating with 3 circles (circle at top!)
  'prelude-of-light': `<svg viewBox="0 0 24 24" fill="#d4c254">
    <circle cx="12" cy="4.8" r="2.2"/>
    <circle cx="5.4" cy="16.2" r="2.2"/>
    <circle cx="18.6" cy="16.2" r="2.2"/>
    <polygon points="5.2,7.4 9.5,8.2 7.2,11.8"/>
    <polygon points="18.8,7.4 16.8,11.8 14.5,8.2"/>
    <polygon points="12,14.2 9.4,19.8 14.6,19.8"/>
  </svg>`,

  // 14. Kokiri Forest — Kokiri's Emerald (gold cradle + faceted emerald gem)
  'kokiri-forest': `<svg viewBox="0 0 24 24">
    <path d="M5.5 14.5c0 3.6 2.9 6 6.5 6s6.5-2.4 6.5-6c-1.8 1.5-4.1 2.2-6.5 2.2s-4.7-.7-6.5-2.2z" fill="#d9b54a"/>
    <polygon points="12,3 17.5,8.2 15.8,15.2 8.2,15.2 6.5,8.2" fill="#4ec46a"/>
    <polygon points="12,5.5 15.1,8.8 14,13.5 10,13.5 8.9,8.8" fill="#8ae89f"/>
  </svg>`,

  // 15. Gerudo Valley — Gerudo Crest (gold/crimson crescent & central jewel)
  'gerudo-valley': `<svg viewBox="0 0 24 24">
    <path d="M12 4.2c-4.7 0-8.5 3.6-8.5 8 0 2.5 1.2 4.7 3.1 6.1-.8-1.4-1.1-3-.7-4.6.6-2.4 2.7-4.3 5.2-4.7.9-.1 1.7-.1 2.5.1-1.3-1.4-2.8-2.2-4.6-2.2 1.2-.5 2.1-.7 3-.7 3.8 0 6.8 2.9 6.8 6.6 0 1.9-.8 3.6-2.1 4.8 2.2-1.3 3.8-3.7 3.8-6.4 0-4.4-3.8-8-8.5-8z" fill="#e07a38"/>
    <polygon points="12,10.5 15.2,14.2 12,18.8 8.8,14.2" fill="#e8b84b"/>
  </svg>`,

  // 16. Hyrule Field — Hylian Shield with Triforce crest
  'hyrule-field': `<svg viewBox="0 0 24 24">
    <path d="M5 4.5h14v7.5c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V4.5z" fill="#4a7fd4"/>
    <polygon points="12,6.5 9.2,11.2 14.8,11.2" fill="#e8c352"/>
    <polygon points="9.2,11.6 6.4,16.2 12,16.2" fill="#e8c352"/>
    <polygon points="14.8,11.6 12,16.2 17.6,16.2" fill="#e8c352"/>
  </svg>`,
};

const MEDALLION_POS = {
  'zeldas-lullaby': { x: 9, y: 35 },
  'song-of-time': { x: 22.5, y: 24.5 },
  'suns-song': { x: 36.2, y: 17.5 },
  'song-of-storms': { x: 50, y: 14 },
  'eponas-song': { x: 63.8, y: 17.5 },
  'sarias-song': { x: 77.5, y: 24.5 },
  'scarecrows-song': { x: 91, y: 35 },
  'minuet-of-forest': { x: 15.5, y: 61.5 },
  'bolero-of-fire': { x: 29.3, y: 52 },
  'serenade-of-water': { x: 43.1, y: 46 },
  'requiem-of-spirit': { x: 56.9, y: 46 },
  'nocturne-of-shadow': { x: 70.7, y: 52 },
  'prelude-of-light': { x: 84.5, y: 61.5 },
  'kokiri-forest': { x: 32, y: 85 },
  'hyrule-field': { x: 50, y: 85 },
  'gerudo-valley': { x: 68, y: 85 },
};

function renderSongTabs() {
  songTabsEl.innerHTML = '';

  SONGS.forEach((song) => {
    const pos = MEDALLION_POS[song.id];
    const tab = document.createElement('button');
    tab.className = 'song-tab';
    tab.role = 'tab';
    tab.title = song.title;
    tab.style.left = `${pos.x}%`;
    tab.style.top = `${pos.y}%`;
    tab.setAttribute('aria-label', song.title);
    tab.setAttribute('aria-selected', String(song.id === currentSong.id));
    tab.innerHTML = SONG_ICONS[song.id] || song.title[0];
    tab.addEventListener('click', () => selectSong(song.id));
    songTabsEl.appendChild(tab);
  });
}

function selectSong(songId) {
  if (isFreePlay) setMode(false);
  stopDemo();
  stopAllNotes();
  currentSong =
    SONGS.find((s) => s.id === songId) ||
    SECRET_SONGS.find((s) => s.id === songId) ||
    SONGS[0];
  songIndex = 0;
  if (isPractice) {
    resetPracticeStats();
    advancePastRests();
  }
  renderSongTabs();
  renderSecretSongs();
  renderSongNotes();
  updatePracticeStatus();
}

function renderSecretSongs() {
  secretSongsListEl.innerHTML = '';

  SECRET_SONGS.forEach((song) => {
    const btn = document.createElement('button');
    btn.className = 'secret-song-btn';
    btn.textContent = song.title;
    btn.setAttribute('aria-selected', String(song.id === currentSong.id));
    btn.addEventListener('click', () => selectSong(song.id));
    secretSongsListEl.appendChild(btn);
  });
}

function renderSongNotes() {
  songTitleEl.textContent = currentSong.title;
  songNotesEl.innerHTML = '';

  let currentChip = null;
  currentSong.notes.forEach((entry, idx) => {
    const step = parseSongStep(entry);
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'song-chip';
    if (step.rest) chip.classList.add('rest');
    if (idx < songIndex) chip.classList.add('done');
    if (idx === songIndex) {
      chip.classList.add('current');
      currentChip = chip;
    }
    chip.textContent = step.label;
    chip.title = `Jump to note ${idx + 1}`;
    chip.addEventListener('click', () => {
      const wasPlaying = Boolean(demoTimer);
      stopDemo();
      stopAllNotes();
      songIndex = idx;
      if (isPractice) advancePastRests();
      renderSongNotes();
      updatePracticeStatus();
      if (wasPlaying) {
        playDemoBtn.textContent = '⏹ Stop';
        runDemoStep();
      }
    });
    songNotesEl.appendChild(chip);
  });

  if (currentChip && (demoTimer || isPractice)) {
    currentChip.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  // Highlight next guided hole on the ocarina
  document.querySelectorAll('.hole-btn').forEach((b) => b.classList.remove('guided'));
  if (!isFreePlay && songIndex < currentSong.notes.length) {
    const step = parseSongStep(currentSong.notes[songIndex]);
    if (!step.rest) {
      const resolved = resolvePlayableNote(step.token);
      if (resolved) {
        const nextBtn = document.querySelector(`.hole-btn[data-key="${resolved.holeKey}"]`);
        if (nextBtn) nextBtn.classList.add('guided');
      }
    }
  }
}

function stopDemo(keepRinging = false) {
  if (demoTimer) {
    clearTimeout(demoTimer);
    demoTimer = null;
  }
  if (!keepRinging) {
    for (const t of demoNoteTimers) {
      clearTimeout(t);
    }
    demoNoteTimers.clear();
  }
  playDemoBtn.textContent = '▶ Auto-Play';
  if (activeVoices.size === 0) {
    resetNoteDisplay();
  }
}

function runDemoStep() {
  if (songIndex >= currentSong.notes.length) {
    stopDemo(true);
    return;
  }
  const step = parseSongStep(currentSong.notes[songIndex]);
  // Subtle human timing feel (±6ms) and legato phrasing for longer notes
  const jitter = (Math.random() - 0.5) * 12;
  const stepMs = Math.max(70, currentSong.tempoMs * step.beats + jitter);

  if (!step.rest) {
    startNote(step.token);
    const duty = step.beats >= 1.5 ? 0.88 : step.beats >= 1 ? 0.8 : 0.74;
    const stopId = setTimeout(() => {
      demoNoteTimers.delete(stopId);
      stopNote(step.token);
    }, stepMs * duty);
    demoNoteTimers.add(stopId);
  }

  songIndex += 1;
  renderSongNotes();
  demoTimer = setTimeout(runDemoStep, stepMs);
}

function toggleDemoPlayback() {
  if (isFreePlay) return;
  if (isPractice) setPractice(false);
  if (demoTimer) {
    stopDemo();
    stopAllNotes();
    return;
  }
  if (songIndex >= currentSong.notes.length) {
    songIndex = 0;
    renderSongNotes();
  }
  playDemoBtn.textContent = '⏹ Stop';
  runDemoStep();
}

playDemoBtn.addEventListener('click', toggleDemoPlayback);

restartSongBtn.addEventListener('click', () => {
  stopDemo();
  stopAllNotes();
  songIndex = 0;
  if (isPractice) {
    resetPracticeStats();
    advancePastRests();
  }
  renderSongNotes();
  updatePracticeStatus();
});

// Keyboard Controls (1-9 in Free Play / Practice, Shift+1-9 for sharps, Space for Auto-Play, 0 to reset)
window.addEventListener('blur', () => {
  heldPointerVoices.clear();
  heldKeyVoices.clear();
  if (areHolesInteractive()) stopAllNotes();
});

window.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  if (e.code === 'Space' && !isFreePlay && !e.metaKey && !e.ctrlKey && !e.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag !== 'BUTTON' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
      e.preventDefault();
      toggleDemoPlayback();
      return;
    }
  }
  if (e.code === 'Digit0' || e.key === '0') {
    stopDemo();
    stopAllNotes();
    songIndex = 0;
    if (isPractice) {
      resetPracticeStats();
      advancePastRests();
    }
    if (!isFreePlay) {
      renderSongNotes();
      updatePracticeStatus();
    }
    return;
  }
  const digitMatch = /^Digit([1-9])$/.exec(e.code);
  if (digitMatch) {
    const baseKey = digitMatch[1];
    const token = e.shiftKey ? `${baseKey}#` : baseKey;
    const played = handleManualPlay(token);
    if (played) heldKeyVoices.set(baseKey, played);
  }
});

window.addEventListener('keyup', (e) => {
  const digitMatch = /^Digit([1-9])$/.exec(e.code);
  if (digitMatch) {
    const baseKey = digitMatch[1];
    const token = heldKeyVoices.get(baseKey);
    if (token) {
      heldKeyVoices.delete(baseKey);
      stopNote(token);
    }
  }
});

// Initialize
renderSongTabs();
renderSecretSongs();
setMode(false);
